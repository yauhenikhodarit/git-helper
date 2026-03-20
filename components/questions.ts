export const questions = [
    {
        id: 1,
        key: "wspolne",
        text: {
            pl: "Czy chcesz wspólne rozliczenie?",
            en: "Do you want joint tax filing?",
            ua: "Чи бажаєте спільну податкову декларацію?",
            ru: "Хотите совместное налоговое декларирование?",
            by: "Ці жадаеце сумесную падатковую дэкларацыю?"
        },
        type: "single",
        options: {
            pl: ["Tak", "Nie"],
            en: ["Yes", "No"],
            ua: ["Так", "Ні"],
            ru: ["Да", "Нет"],
            by: ["Так", "Не"]
        },
        hint: {
            pl: "Wspólne rozliczenie pozwala małżonkom złożyć PIT razem, co może zmniejszyć podatek.",
            en: "Joint filing allows married couples to submit PIT together, which may reduce taxes.",
            ua: "Спільна декларація дозволяє подружжю подавати PIT разом, що може зменшити податок.",
            ru: "Совместная декларация позволяет супругам подать PIT вместе, что может снизить налог.",
            by: "Сумесная дэкларацыя дазваляе жанатым падаваць PIT разам, што можа зменшыць падатак."
        }
    },
    {
        id: 2,
        key: "dzieci",
        text: {
            pl: "Ile dzieci posiadasz?",
            en: "How many children do you have?",
            ua: "Скільки у вас дітей?",
            ru: "Сколько у вас детей?",
            by: "Колькі ў вас дзяцей?"
        },
        type: "single",
        options: {
            pl: ["0", "1", "2", "3+"],
            en: ["0", "1", "2", "3+"],
            ua: ["0", "1", "2", "3+"],
            ru: ["0", "1", "2", "3+"],
            by: ["0", "1", "2", "3+"]
        },
        hint: {
            pl: "Wprowadź liczbę dzieci, które masz na utrzymaniu.",
            en: "Enter the number of children you are responsible for.",
            ua: "Введіть кількість дітей на вашому утриманні.",
            ru: "Введите количество детей на вашем содержании.",
            by: "Увядзіце колькасць дзяцей на вашым утрыманні."
        }
    },
    {
        id: 3,
        key: "koszty",
        text: {
            pl: "Czy masz koszty uzyskania przychodu?",
            en: "Do you have deductible expenses?",
            ua: "Чи маєте ви витрати, що підлягають вирахуванню?",
            ru: "Есть ли у вас расходы, подлежащие вычету?",
            by: "Ці ёсць у вас выдаткі, якія падлягаюць выліку?"
        },
        type: "single",
        options: {
            pl: ["Tak", "Nie"],
            en: ["Yes", "No"],
            ua: ["Так", "Ні"],
            ru: ["Да", "Нет"],
            by: ["Так", "Не"]
        },
        hint: {
            pl: "Koszty uzyskania przychodu to wydatki związane z pracą, które mogą zmniejszyć Twój podatek.",
            en: "Deductible expenses are work-related costs that can reduce your tax.",
            ua: "Витрати, що підлягають вирахуванню, пов'язані з роботою і можуть зменшити ваш податок.",
            ru: "Расходы, подлежащие вычету, связаны с работой и могут уменьшить ваш налог.",
            by: "Выдаткі, якія падлягаюць выліку, звязаныя з працай і могуць зменшыць ваш падатак."
        }
    },
    {
        id: 4,
        key: "dochód",
        text: {
            pl: "Jaki jest Twój roczny dochód brutto?",
            en: "What is your annual gross income?",
            ua: "Який ваш річний валовий дохід?",
            ru: "Каков ваш годовой валовой доход?",
            by: "Які ваш гадавы валавы даход?"
        },
        type: "number",
        hint: {
            pl: "Podaj kwotę brutto, którą zarobiłeś w ciągu roku.",
            en: "Enter the gross amount you earned during the year.",
            ua: "Введіть валову суму, яку ви заробили протягом року.",
            ru: "Введите валовую сумму, которую вы заработали за год.",
            by: "Увядзіце валавую суму, якую вы зарабілі за год."
        }
    },
    {
        id: 5,
        key: "ulgi",
        text: {
            pl: "Z jakich ulg podatkowych korzystasz?",
            en: "Which tax reliefs do you use?",
            ua: "Якими податковими пільгами ви користуєтесь?",
            ru: "Какими налоговыми льготами вы пользуетесь?",
            by: "Якімі падатковымі льготамі вы карыстаецеся?"
        },
        type: "multi",
        options: {
            pl: ["Ulga na dzieci", "Ulga internetowa", "Darowizny"],
            en: ["Child tax relief", "Internet relief", "Donations"],
            ua: ["Пільга на дітей", "Пільга на інтернет", "Пожертви"],
            ru: ["Льгота на детей", "Льгота на интернет", "Пожертвования"],
            by: ["Падаткавая льгота на дзяцей", "Падаткавая льгота на інтэрнэт", "Ахвяраванні"]
        },
        hint: {
            pl: "Wybierz ulgi, które Ci przysługują, aby obliczyć potencjalny zwrot.",
            en: "Select the reliefs you qualify for to calculate potential refund.",
            ua: "Виберіть пільги, на які ви маєте право, щоб розрахувати можливе повернення.",
            ru: "Выберите льготы, на которые вы имеете право, чтобы рассчитать возможный возврат.",
            by: "Выберыце льготы, на якія вы маеце права, каб разлічыць магчымы вяртанне."
        }
    },
    {
        id: 6,
        key: "inne_dochody",
        text: {
            pl: "Czy posiadasz inne źródła dochodu?",
            en: "Do you have other sources of income?",
            ua: "Чи маєте інші джерела доходу?",
            ru: "Есть ли у вас другие источники дохода?",
            by: "Ці ёсць у вас іншыя крыніцы даходу?"
        },
        type: "single",
        options: {
            pl: ["Tak", "Nie"],
            en: ["Yes", "No"],
            ua: ["Так", "Ні"],
            ru: ["Да", "Нет"],
            by: ["Так", "Не"]
        },
        hint: {
            pl: "Podaj, czy masz dochody z innych źródeł, np. wynajem, umowy zlecenia.",
            en: "Indicate if you have income from other sources, e.g., rental or contracts.",
            ua: "Вкажіть, чи маєте доходи з інших джерел, наприклад оренда або контракти.",
            ru: "Укажите, есть ли у вас доходы из других источников, например аренда или контракты.",
            by: "Пакажыце, ці ёсць у вас даходы з іншых крыніц, напрыклад арэнда або кантракты."
        }
    }
];