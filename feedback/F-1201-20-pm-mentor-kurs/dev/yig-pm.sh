#!/bin/bash
# PM mentor darslarini bo'laklardan yig'ish (F-1201-20). Texnik darslarning yig.sh siga tegilmaydi.
# Umumiy: parts/01-asos.jsx parts/02-dvigatel.jsx parts/02b-rasm.jsx (N1Fit, useAct) + parts/02p-pm.jsx (PM sahnalari)
# OUT=<papka> bo'lsa o'sha joyga.
set -e
cd /home/kali/Desktop/internetLesson/src/mentor-kurs
O=${OUT:-.}
declare -A M=([pm-custdev]=PmCustDevMentorLesson [pm-mahsulot]=PmMahsulotMentorLesson [pm-ishi]=PmIshiMentorLesson [pm-jtbd]=PmJtbdMentorLesson [pm-mvp]=PmMvpMentorLesson [pm-prioritet]=PmPrioritetMentorLesson [pm-story]=PmStoryMentorLesson [pm-prd]=PmPrdMentorLesson [pm-metrika]=PmMetrikaMentorLesson [pm-osish]=PmOsishMentorLesson [pm-pitch]=PmPitchMentorLesson)
for d in "${!M[@]}"; do
  cat parts/01-asos.jsx parts/02-dvigatel.jsx parts/02b-rasm.jsx parts/02p-pm.jsx $d/parts/*.jsx > $O/${M[$d]}.jsx
  echo "yig'ildi: $O/${M[$d]}.jsx ($(wc -l < $O/${M[$d]}.jsx) satr)"
done
