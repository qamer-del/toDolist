export type Language = 'ar' | 'en' | 'fr';

export type Dictionary = {
    app: {
        title: string;
        subtitle: string;
    };
    form: {
        placeholder: string;
        add: string;
    };
    filter: {
        all: string;
        active: string;
        completed: string;
    };
    stats: {
        itemsLeft: string;
        clear: string;
    };
    empty: {
        title: string;
        subtitle: string;
    };
    theme: {
        toggle: string;
    };
    footer: {
        hint: string;
    };
    language: {
        select: string;
    };
};

export const dictionaries: Record<Language, Dictionary> = {
    ar: {
        app: {
            title: 'تاسك فلو',
            subtitle: 'نظّم وقتك، وحقق أهدافك',
        },
        form: {
            placeholder: 'ما الذي تريد إنجازه اليوم؟',
            add: 'إضافة',
        },
        filter: {
            all: 'الكل',
            active: 'نشط',
            completed: 'مكتمل',
        },
        stats: {
            itemsLeft: 'مهمة متبقية',
            clear: 'مسح المكتملة',
        },
        empty: {
            title: 'لا توجد مهام حالياً',
            subtitle: 'أضف مهمتك الأولى من الأعلى للبدء',
        },
        theme: {
            toggle: 'تبديل المظهر',
        },
        footer: {
            hint: 'أضغط مرتين لتعديل المهمة',
        },
        language: {
            select: 'اللغة',
        },
    },
    en: {
        app: {
            title: 'TaskFlow',
            subtitle: 'Stay organized, stay focused',
        },
        form: {
            placeholder: 'What needs to be done?',
            add: 'Add',
        },
        filter: {
            all: 'All',
            active: 'Active',
            completed: 'Completed',
        },
        stats: {
            itemsLeft: 'items left',
            clear: 'Clear completed',
        },
        empty: {
            title: 'No tasks yet',
            subtitle: 'Add a task above to get started',
        },
        theme: {
            toggle: 'Toggle theme',
        },
        footer: {
            hint: 'Double-click to edit',
        },
        language: {
            select: 'Language',
        },
    },
    fr: {
        app: {
            title: 'TaskFlow',
            subtitle: 'Restez organisé, restez concentré',
        },
        form: {
            placeholder: 'Que faut-il faire ?',
            add: 'Ajouter',
        },
        filter: {
            all: 'Tous',
            active: 'Actifs',
            completed: 'Terminés',
        },
        stats: {
            itemsLeft: 'tâches restantes',
            clear: 'Effacer terminés',
        },
        empty: {
            title: 'Aucune tâche pour le moment',
            subtitle: 'Ajoutez une tâche ci-dessus pour commencer',
        },
        theme: {
            toggle: 'Changer de thème',
        },
        footer: {
            hint: 'Double-cliquez pour modifier',
        },
        language: {
            select: 'Langue',
        },
    },
};
