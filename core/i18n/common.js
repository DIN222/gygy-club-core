// core/i18n/common.js
// v1.1.1 — 2026-11-29
// Общий словарь: вход, Холл, паспорт, регистрация, «Это круто», бар, Сувениры,
// отзывы, платёжный терминал.
// Только данные (без импортов): их подключает core/localization.js.

export const COMMON_DICT = {
    en: {
        btn_who_are_you: 'WHO ARE YOU?',
        btn_enter_club: 'ENTER CLUB',
        welcome_charlie: "I'M CHARLIE",
        welcome_quote: 'In every joke there is a share of whisky',
        welcome_title: 'WELCOME',
        door_alt: 'Enter GY-GY Club',
        nav_back: 'Back',
        nav_home: 'Home',

        hall_title: 'HALL',
        hall_quote: 'In every joke there is a share of whisky',
        zone_ai_room: 'AI ROOM',
        zone_bar: 'BAR',
        zone_atelier: 'Atelier «Horse in a Coat»',
        zone_store: 'THE OLD CURIOSITY SHOP',
        zone_souvenirs: 'SOUVENIRS',
        zone_hall_of_fame: '★ THIS IS GREAT!!!',

        passport_title: 'GY-GY PASSPORT',
        btn_edit_passport: 'EDIT',

        identity_quote: 'There is never too much champagne',
        nick_own: 'OR YOUR NICK',
        nick_club: 'OR CLUB NICK',
        txt_photo: 'OR PHOTO',
        txt_avatar: 'OR AVATAR',
        btn_enter: 'ENTER',
        btn_save_passport: 'SAVE',
        btn_go_hall: 'GO TO THE HALL',
        passport_save_failed: 'Passport could not be saved. Please try again.',
        nick_enter: 'Enter nick',
        nick_reroll: 'Another one',
        service_info: 'Service info',
        club_nicknames: 'BigCoin|Striker|Champagne|Tycoon|Lucky|Insider|Phantom|Winner|Captain|Maestro|Prime|Navigator|Puncher|Triumph|Oracle',

        hof_title: '★ THIS IS GREAT',
        hof_subtitle: 'Club prints that earned recognition. They stay here forever — not just for a day in the news.',
        hof_empty: 'Nothing here yet — be the first whose print earns recognition.',
        hof_like: 'Like',
        hof_liked: 'Liked',
        hof_need_passport: 'Passport required',
        hof_unknown: 'Unknown',

        bar_tables: 'TABLES ZONE',
        bar_destress: 'DE-STRESS STUDIO',

        souvenirs_title: 'SOUVENIRS',
        souvenirs_note: 'The souvenir shelf is being prepared. Tell us what you would like to see here — leave a review or a wish below.',

        rv_title: 'Reviews',
        rv_rating: 'Rating (optional)',
        rv_text_ph: 'Your review',
        rv_name_ph: 'Name (optional)',
        rv_send: 'Send',
        rv_empty: 'No reviews yet — be the first.',
        rv_guest: 'Guest',
        rv_short: 'Please write a few words.',
        rv_fail: 'Could not send your review. Please try again later.',
        rv_thanks: 'Thank you for your review!',

        pt_alt: 'Payment terminal',
        pt_amount: 'AMOUNT',
        pt_tap: 'TAP TO PAY',
        pt_processing: 'PROCESSING',
        pt_approved: 'APPROVED',
        pt_order: 'Order',
        pt_date: 'Date',
        pt_total: 'TOTAL',
        pt_save: 'Save receipt',
        pt_done: 'DONE'
    },

    fr: {
        btn_who_are_you: 'QUI ÊTES-VOUS ?',
        btn_enter_club: 'ENTRER AU CLUB',
        welcome_charlie: 'JE SUIS CHARLIE',
        welcome_quote: 'Dans chaque blague, il y a une part de whisky',
        welcome_title: 'BIENVENUE',
        door_alt: 'Entrer au GY-GY Club',
        nav_back: 'Retour',
        nav_home: 'Accueil',

        hall_title: 'HALL',
        hall_quote: 'Dans chaque blague, il y a une part de whisky',
        zone_ai_room: 'SALLE IA',
        zone_bar: 'BAR',
        zone_atelier: 'Atelier « Horse in a Coat »',
        zone_store: 'LE MAGASIN D’ANTIQUITÉS',
        zone_souvenirs: 'SOUVENIRS',
        zone_hall_of_fame: '★ C’EST GÉNIAL !!!',

        passport_title: 'PASSEPORT GY-GY',
        btn_edit_passport: 'MODIFIER',

        identity_quote: 'Il n’y a jamais trop de champagne',
        nick_own: 'OU VOTRE PSEUDO',
        nick_club: 'OU PSEUDO DU CLUB',
        txt_photo: 'OU PHOTO',
        txt_avatar: 'OU AVATAR',
        btn_enter: 'ENTRER',
        btn_save_passport: 'ENREGISTRER',
        btn_go_hall: 'ALLER AU HALL',
        passport_save_failed: 'Le passeport n’a pas pu être enregistré. Veuillez réessayer.',
        nick_enter: 'Votre pseudo',
        nick_reroll: 'Un autre',
        service_info: 'Infos de service',
        club_nicknames: 'BigCoin|Attaquant|Champagne|Magnat|Veinard|Initié|Fantôme|Vainqueur|Capitaine|Maestro|Prime|Navigateur|Cogneur|Triomphe|Oracle',

        hof_title: '★ C’EST GÉNIAL',
        hof_subtitle: 'Les imprimés du club qui ont gagné la reconnaissance. Ils restent ici pour toujours — pas seulement un jour dans l’actualité.',
        hof_empty: 'Rien pour l’instant — soyez le premier dont l’imprimé sera reconnu.',
        hof_like: 'J’aime',
        hof_liked: 'Aimé',
        hof_need_passport: 'Passeport requis',
        hof_unknown: 'Inconnu',

        bar_tables: 'ZONE DES TABLES',
        bar_destress: 'STUDIO ANTI-STRESS',

        souvenirs_title: 'SOUVENIRS',
        souvenirs_note: 'Le rayon souvenirs est en préparation. Dites-nous ce que vous aimeriez y voir : laissez un avis ou un souhait ci-dessous.',

        rv_title: 'Avis',
        rv_rating: 'Note (facultatif)',
        rv_text_ph: 'Votre avis',
        rv_name_ph: 'Nom (facultatif)',
        rv_send: 'Envoyer',
        rv_empty: 'Pas encore d’avis — soyez le premier.',
        rv_guest: 'Invité',
        rv_short: 'Merci d’écrire quelques mots.',
        rv_fail: 'Impossible d’envoyer votre avis. Veuillez réessayer plus tard.',
        rv_thanks: 'Merci pour votre avis !',

        pt_alt: 'Terminal de paiement',
        pt_amount: 'MONTANT',
        pt_tap: 'TOUCHEZ POUR PAYER',
        pt_processing: 'TRAITEMENT',
        pt_approved: 'APPROUVÉ',
        pt_order: 'Commande',
        pt_date: 'Date',
        pt_total: 'TOTAL',
        pt_save: 'Enregistrer le reçu',
        pt_done: 'TERMINER'
    },

    ru: {
        btn_who_are_you: 'А ВЫ КТО?',
        btn_enter_club: 'ВОЙТИ В КЛУБ',
        btn_save_passport: 'СОХРАНИТЬ',
        btn_go_hall: 'ПЕРЕЙТИ В ХОЛЛ',
        passport_save_failed: 'Не удалось сохранить паспорт. Попробуйте ещё раз.'
    }
};
