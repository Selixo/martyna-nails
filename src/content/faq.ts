export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  draft?: boolean;
};

export const faq: readonly FaqItem[] = [
  {
    id: "umowienie",
    question: "Jak umówić wizytę?",
    answer:
      "Najszybciej online — kliknij „Umów wizytę”, wybierz usługę i wolny termin. Możesz też zadzwonić: +48 570 033 312.",
  },
  {
    id: "czas",
    question: "Ile trwa wizyta?",
    answer:
      "To zależy od usługi i zdobień. Orientacyjny czas pokazuje kreator na górze strony, a dokładny zobaczysz przy rezerwacji.",
  },
  {
    id: "przygotowanie",
    question: "Jak przygotować się do wizyty?",
    answer:
      "Przyjdź z czystymi dłońmi, najlepiej bez kremu. Jeśli masz stylizację z innego salonu, zaznacz to przy rezerwacji — zaplanujemy jej ściągnięcie.",
  },
  {
    id: "wlasny-wzor",
    question: "Czy mogę przyjść z własnym wzorem?",
    answer:
      "Jasne! Pokaż zdjęcie inspiracji albo zaprojektuj stylizację w kreatorze. Ostateczną wycenę potwierdzimy na wizycie.",
  },
  {
    id: "materialy",
    question: "Na jakich materiałach pracujesz?",
    answer:
      "Wyłącznie na sprawdzonych produktach renomowanych marek — od preparacji płytki po ostatni detal.",
  },
  {
    id: "odwolanie",
    question: "Czy mogę odwołać lub przełożyć termin?",
    answer:
      "Tak. Wizytę możesz bezpłatnie odwołać albo przełożyć najpóźniej 24 godziny przed terminem — w zakładce „Moje wizyty” albo telefonicznie. Jeśli coś wypadnie Ci później, zadzwoń, a razem znajdziemy rozwiązanie.",
    draft: true,
  },
  {
    id: "platnosc",
    question: "Jak mogę zapłacić?",
    answer: "Płatność na miejscu, po wizycie — gotówką lub BLIK-iem.",
    draft: true,
  },
];
