import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus } from '../../core/entity';
import { LiveGateway } from '../live/live.gateway';
import { PaymentWebhook, paymentStatus } from './payment-status';

export type RecordResult =
  | { kind: 'created'; status: PaymentStatus }
  | { kind: 'duplicate' }
  | { kind: 'order-not-found' };

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment) private readonly repo: Repository<Payment>,
    private readonly live: LiveGateway,
  ) {}

  // Imzo tekshirilgandan KEYIN chaqiriladi (controller). Summa buyurtma jami bilan solishtiriladi.
  async record(w: PaymentWebhook): Promise<RecordResult> {
    const orders: { total: number }[] = await this.repo.query(
      'SELECT total FROM orders WHERE id = $1',
      [w.orderId],
    );
    if (orders.length === 0) return { kind: 'order-not-found' };
    const status = paymentStatus(w.status, w.amount, orders[0].total);

    // Bitta so'rov: UNIQUE (payment_id) bo'lsa — hech narsa qilmaydi va qator qaytarmaydi.
    // Ikki so'rov bir vaqtda kelsa ham: ikkinchi INSERT birinchisi tugashini kutadi va DO NOTHING — bazada bitta qator.
    const inserted: { id: number }[] = await this.repo.query(
      `INSERT INTO payments (payment_id, order_id, status, amount) VALUES ($1, $2, $3, $4)
       ON CONFLICT (payment_id) DO NOTHING
       RETURNING id`,
      [w.paymentId, w.orderId, status, w.amount],
    );
    if (inserted.length === 0) return { kind: 'duplicate' };

    // qator bazada — ochiq panellar GET /admin/orders ni qayta so'raydi
    this.live.orderChanged(w.orderId, 'payment');
    return { kind: 'created', status };
  }
}
