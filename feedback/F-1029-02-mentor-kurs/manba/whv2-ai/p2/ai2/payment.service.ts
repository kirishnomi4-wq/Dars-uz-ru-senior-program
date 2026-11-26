import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, Payment, PaymentStatus } from '../../core/entity';

export interface WebhookBody {
  paymentId: string;
  orderId: number;
  status: 'paid' | 'failed';
  amount: number;
}

export interface RecordResult {
  ok: true;
  duplicate: boolean;
  status?: PaymentStatus;
}

// Tana shakli tekshiruvi — imzo tekshiruvidan keyin ishlaydi
export function parseWebhookBody(body: unknown): WebhookBody | null {
  if (typeof body !== 'object' || body === null) return null;
  const b = body as Record<string, unknown>;
  if (typeof b.paymentId !== 'string' || b.paymentId === '') return null;
  if (b.paymentId.length > 255) return null;
  if (!Number.isInteger(b.orderId) || (b.orderId as number) <= 0) return null;
  if (b.status !== 'paid' && b.status !== 'failed') return null;
  if (!Number.isInteger(b.amount) || (b.amount as number) < 0) return null;
  return {
    paymentId: b.paymentId,
    orderId: b.orderId as number,
    status: b.status,
    amount: b.amount as number,
  };
}

// PostgreSQL 23505 — unique_violation (payment_id takrori)
function isUniqueViolation(err: unknown): boolean {
  const e = err as { code?: string; driverError?: { code?: string } };
  return e?.code === '23505' || e?.driverError?.code === '23505';
}

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Order) private readonly orders: Repository<Order>,
    @InjectRepository(Payment) private readonly payments: Repository<Payment>,
  ) {}

  async record(body: unknown): Promise<RecordResult> {
    const data = parseWebhookBody(body);
    if (!data) throw new BadRequestException("Noto'g'ri ma'lumot");

    const order = await this.orders.findOne({ where: { id: data.orderId } });
    if (!order)
      throw new NotFoundException(`Buyurtma topilmadi: #${data.orderId}`);

    // «To'landi» faqat summa buyurtma jamiga teng bo'lsa. Mos kelmasa to'lov yoziladi, lekin holat boshqa.
    const status: PaymentStatus =
      data.status === 'failed'
        ? 'FAILED'
        : data.amount === order.total
          ? 'PAID'
          : 'AMOUNT_MISMATCH';

    // Yozish atomik: ikki bir xil so'rov bir vaqtda kelsa, ikkinchisi unique xatoga uchraydi — ikkinchi qator yo'q
    try {
      await this.payments.insert({
        payment_id: data.paymentId,
        order: { id: order.id },
        amount: data.amount,
        status,
      });
    } catch (err) {
      if (isUniqueViolation(err)) return { ok: true, duplicate: true };
      throw err;
    }
    return { ok: true, duplicate: false, status };
  }
}
