// ==UserScript==
// @name                YT + Music Nexus Patch
// @name:tr             YT + Music Nexus Patch
// @name:es             YT + Music Nexus Patch
// @name:de             YT + Music Nexus Patch
// @name:fr             YT + Music Nexus Patch
// @name:ru             YT + Music Nexus Patch
// @name:pt-BR          YT + Music Nexus Patch
// @name:it             YT + Music Nexus Patch
// @namespace           https://greasyfork.org/users/1645298-%D0%B5%D0%B8s%D0%B0%D0%B3
// @version             5.7.0
// @description         One Nexus. Two Platforms. A Better Experience. A growing collection of enhancements and customizations for YouTube and YouTube Music, bringing both platforms together under one unified experience. Currently features custom Premium-inspired logos with light and dark theme support, a built-in network-level ad blocker with a one-click diagnostic report tool, customizable keyboard shortcuts, a Shorts blocker and automatic updates.
// @description:tr      Tek Merkez. İki Platform. Daha İyi Bir Deneyim. YouTube ve YouTube Music için geliştirilen, her iki platformu tek bir bütünleşik deneyimde buluşturan özelleştirmeler ve iyileştirmeler koleksiyonu. Şu anda açık ve koyu tema desteği ile Premium tarzı özel logolar, tek tuşla teşhis raporu alabilen yerleşik ağ seviyesinde reklam engelleyici, özelleştirilebilir klavye kısayolları, Shorts engelleme ve otomatik güncelleme desteği sunar.
// @description:es      Un solo centro. Dos plataformas. Una mejor experiencia. Una colección de mejoras y personalizaciones para YouTube y YouTube Music que reúne ambas plataformas en una experiencia unificada. Actualmente incluye logotipos personalizados inspirados en Premium, compatibles con los temas claro y oscuro, atajos de teclado personalizables y actualización automática.
// @description:de      Ein Zentrum. Zwei Plattformen. Ein besseres Erlebnis. Eine Sammlung von Erweiterungen und Anpassungen für YouTube und YouTube Music, die beide Plattformen in einem einheitlichen Erlebnis vereint. Derzeit mit benutzerdefinierten, von Premium inspirierten Logos, Unterstützung für helle und dunkle Designs, anpassbare Tastenkürzel sowie automatischer Aktualisierung.
// @description:fr      Un seul centre. Deux plateformes. Une meilleure expérience. Une collection d'améliorations et de personnalisations pour YouTube et YouTube Music, réunissant les deux plateformes dans une expérience unifiée. Inclut actuellement des logos personnalisés inspirés de Premium, compatibles avec les thèmes clair et sombre, des raccourcis clavier personnalisables ainsi qu'une mise à jour automatique.
// @description:ru      Один центр. Две платформы. Лучший опыт. Коллекция улучшений и настроек для YouTube и YouTube Music, объединяющая обе платформы в единую экосистему. В текущей версии доступны пользовательские логотипы в стиле Premium с поддержкой светлой и тёмной тем оформления, настраиваемыми горячими клавишами и автоматическим обновлением.
// @description:pt-BR   Um só lugar. Duas plataformas. Uma experiência melhor. Uma coleção de melhorias e personalizações para YouTube e YouTube Music, reunindo ambas as plataformas em uma experiência unificada. Atualmente inclui logotipos personalizados inspirados no Premium, compatibilidade com temas claro e escuro, atalhos de teclado personalizáveis e atualização automática.
// @description:it      Un unico centro. Due piattaforme. Un'esperienza migliore. Una raccolta di miglioramenti e personalizzazioni per YouTube e YouTube Music, che riunisce entrambe le piattaforme in un'esperienza unificata. Attualmente include loghi personalizzati ispirati a Premium, supporto per i temi chiaro e scuro, scorciatoie da tastiera personalizzabili e aggiornamento automatico.
// @supportURL          https://github.com/enswrdev/yt-nexuspatch/issues
// @icon                https://images.icon-icons.com/1099/PNG/512/1485482355-youtube_78661.png
// @author              еиsаг
// @license             MIT
// @match               https://www.youtube.com/*
// @match               https://youtube.com/*
// @match               https://music.youtube.com/*
// @match               *://*.youtube.com/*
// @match               *://*.music.youtube.com/*
// @grant               GM_getValue
// @grant               GM_setValue
// @grant               GM_registerMenuCommand
// @grant               GM_unregisterMenuCommand
// @grant               unsafeWindow
// @run-at              document-start
// @downloadURL https://update.greasyfork.org/scripts/596625/YT%20%2B%20Music%20Nexus%20Patch.user.js
// @updateURL https://update.greasyfork.org/scripts/596625/YT%20%2B%20Music%20Nexus%20Patch.meta.js
// ==/UserScript==


(function () {
    'use strict';

    const SETTINGS = {
        adBlock: 1,
        gameBlock: 1,
        shortsBlock: 0,
        touchMenu: 0,
        ytLogo: 1,
        musicLogo: 1,
        debug: 1
    };

    const PAGE = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const readOption = typeof GM_getValue === 'function' ? GM_getValue : (key, fallback) => fallback;
    const writeOption = typeof GM_setValue === 'function' ? GM_setValue : () => {};
    const registerMenu = typeof GM_registerMenuCommand === 'function' ? GM_registerMenuCommand : null;
    const unregisterMenu = typeof GM_unregisterMenuCommand === 'function' ? GM_unregisterMenuCommand : null;

    const config = {
        adBlock: !!readOption('nx.adBlock', SETTINGS.adBlock),
        gameBlock: !!readOption('nx.gameBlock', SETTINGS.gameBlock),
        shortsBlock: !!readOption('nx.shortsBlock', SETTINGS.shortsBlock),
        touchMenu: !!readOption('nx.touchMenu', SETTINGS.touchMenu),
        ytLogo: !!readOption('nx.ytLogo', SETTINGS.ytLogo),
        musicLogo: !!readOption('nx.musicLogo', SETTINGS.musicLogo),
        debug: !!readOption('nx.debug', SETTINGS.debug)
    };

    if (PAGE.trustedTypes && PAGE.trustedTypes.createPolicy) {
        if (!PAGE.trustedTypes.defaultPolicy) {
            const passThroughFn = (x) => x;
            PAGE.trustedTypes.createPolicy('default', {
                createHTML: passThroughFn,
                createScriptURL: passThroughFn,
                createScript: passThroughFn,
            });
        }
    }

    const I18N = {
        en: {
            debug: 'Console debug', ytLogo: 'YouTube Premium logo', musicLogo: 'YouTube Music Premium logo',
            gameBlock: 'Game blocking', adBlock: 'Ad blocking', on: 'ON', off: 'OFF',
            total: 'total events', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Copy ad report', reportCopied: 'Ad report copied to clipboard',
            reportFailed: 'Could not copy automatically - select and copy the text below',
            openIssue: 'Open GitHub issue', feedback: 'GreasyFork feedback', close: 'Close',
            shortcuts: 'Keyboard shortcuts', shortcutsHint: 'Click a shortcut, then press the new keys. ESC cancels recording. Outside recording, ESC closes the panel and discards changes.',
            pressKeys: 'Press keys…', resetDefaults: 'Reset defaults', rememberSpeed: 'Remember speed on new videos',
            shortcutSeekBack10: 'Back 10 seconds', shortcutSeekForward10: 'Forward 10 seconds',
            shortcutSeekBack30: 'Back 30 seconds', shortcutSeekForward30: 'Forward 30 seconds',
            shortcutSpeedUp: 'Speed up', shortcutSpeedDown: 'Slow down', shortcutSpeedReset: 'Reset speed',
            shortcutCinemaMode: 'Cinema mode', shortcutLoopVideo: 'Loop video', shortcutPip: 'Picture-in-Picture',
            shortcutScreenshot: 'Copy video frame', shortcutOpenShortcuts: 'Shortcut settings',
            frameCopied: 'Video frame copied to clipboard', frameSaved: 'Video frame saved as PNG',
            frameFailed: 'Could not capture the video frame', pipFailed: 'Picture-in-Picture is not available right now',
            shortsBlock: 'Shorts blocking', touchMenu: 'Touch menu', shortcutCopyLink: 'Copy link at current time',
            shortcutAddBookmark: 'Add or remove bookmark', shortcutPrevBookmark: 'Jump to previous bookmark',
            shortcutNextBookmark: 'Jump to next bookmark', shortcutOpenBookmarks: 'Bookmarks panel',
            bookmarkName: 'Bookmark name',
            bookmarks: 'Bookmarks', bookmarkAdded: 'Bookmark saved at', bookmarkRemoved: 'Bookmark removed at',
            noBookmarks: 'No bookmarks for this video', linkCopied: 'Link copied to clipboard', linkFailed: 'Could not copy the link'
        },
        tr: {
            debug: 'Konsol debug', ytLogo: 'YouTube Premium logo', musicLogo: 'YouTube Music Premium logo',
            gameBlock: 'Oyun engelleme', adBlock: 'Reklam engelleme', on: 'AÇIK', off: 'KAPALI',
            total: 'toplam olay', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Reklam raporu kopyala', reportCopied: 'Reklam raporu panoya kopyalandı',
            reportFailed: 'Otomatik kopyalanamadı - aşağıdaki metni seçip kopyalayın',
            openIssue: 'GitHub sorunu aç', feedback: 'GreasyFork geri bildirim', close: 'Kapat',
            shortcuts: 'Klavye kısayolları', shortcutsHint: 'Bir kısayola tıklayın, sonra yeni tuşlara basın. ESC kaydı iptal eder. Kayıt yokken ESC paneli kapatır ve değişiklikleri atar.',
            pressKeys: 'Tuşlara basın…', resetDefaults: 'Varsayılanlara dön', rememberSpeed: 'Yeni videolarda hızı hatırla',
            shortcutSeekBack10: '10 saniye geri', shortcutSeekForward10: '10 saniye ileri',
            shortcutSeekBack30: '30 saniye geri', shortcutSeekForward30: '30 saniye ileri',
            shortcutSpeedUp: 'Hızı artır', shortcutSpeedDown: 'Hızı azalt', shortcutSpeedReset: 'Hızı sıfırla',
            shortcutCinemaMode: 'Sinema modu', shortcutLoopVideo: 'Video döngüsü', shortcutPip: 'Resim içinde resim',
            shortcutScreenshot: 'Video karesini kopyala', shortcutOpenShortcuts: 'Kısayol ayarları',
            frameCopied: 'Video karesi panoya kopyalandı', frameSaved: 'Video karesi PNG olarak kaydedildi',
            frameFailed: 'Video karesi yakalanamadı', pipFailed: 'Resim içinde resim şu an kullanılamıyor',
            shortsBlock: 'Shorts engelleme', touchMenu: 'Dokunmatik menü', shortcutCopyLink: 'O anki zamanın bağlantısını kopyala',
            shortcutAddBookmark: 'Yer imi ekle veya kaldır', shortcutPrevBookmark: 'Önceki yer imine atla',
            shortcutNextBookmark: 'Sonraki yer imine atla', shortcutOpenBookmarks: 'Yer imleri paneli',
            bookmarkName: 'Yer imi adı',
            bookmarks: 'Yer imleri', bookmarkAdded: 'Yer imi kaydedildi:', bookmarkRemoved: 'Yer imi kaldırıldı:',
            noBookmarks: 'Bu videoda yer imi yok', linkCopied: 'Bağlantı panoya kopyalandı', linkFailed: 'Bağlantı kopyalanamadı'
        },
        es: {
            debug: 'Depuración en consola', ytLogo: 'Logotipo de YouTube Premium', musicLogo: 'Logotipo de YouTube Music Premium',
            gameBlock: 'Bloqueo de juegos', adBlock: 'Bloqueo de anuncios', on: 'ACTIVADO', off: 'DESACTIVADO',
            total: 'eventos totales', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Copiar informe de anuncios', reportCopied: 'Informe copiado al portapapeles',
            reportFailed: 'No se pudo copiar automáticamente: selecciona y copia el texto de abajo',
            openIssue: 'Abrir issue en GitHub', feedback: 'Comentarios en GreasyFork', close: 'Cerrar',
            shortcuts: 'Atajos de teclado', shortcutsHint: 'Haz clic en un atajo y pulsa las nuevas teclas. ESC cancela la grabación. Sin grabación, ESC cierra el panel y descarta los cambios.',
            pressKeys: 'Pulsa las teclas…', resetDefaults: 'Restablecer', rememberSpeed: 'Recordar velocidad en nuevos vídeos',
            shortcutSeekBack10: 'Retroceder 10 segundos', shortcutSeekForward10: 'Avanzar 10 segundos',
            shortcutSeekBack30: 'Retroceder 30 segundos', shortcutSeekForward30: 'Avanzar 30 segundos',
            shortcutSpeedUp: 'Aumentar velocidad', shortcutSpeedDown: 'Reducir velocidad', shortcutSpeedReset: 'Restablecer velocidad',
            shortcutCinemaMode: 'Modo cine', shortcutLoopVideo: 'Repetir video', shortcutPip: 'Imagen en imagen',
            shortcutScreenshot: 'Copiar fotograma', shortcutOpenShortcuts: 'Ajustes de atajos',
            frameCopied: 'Fotograma copiado al portapapeles', frameSaved: 'Fotograma guardado como PNG',
            frameFailed: 'No se pudo capturar el fotograma', pipFailed: 'Imagen en imagen no está disponible ahora',
            shortsBlock: 'Bloqueo de Shorts', touchMenu: 'Menú táctil', shortcutCopyLink: 'Copiar enlace en el tiempo actual',
            shortcutAddBookmark: 'Añadir o quitar marcador', shortcutPrevBookmark: 'Ir al marcador anterior',
            shortcutNextBookmark: 'Ir al siguiente marcador', shortcutOpenBookmarks: 'Panel de marcadores',
            bookmarkName: 'Nombre del marcador',
            bookmarks: 'Marcadores', bookmarkAdded: 'Marcador guardado en', bookmarkRemoved: 'Marcador eliminado en',
            noBookmarks: 'No hay marcadores para este vídeo', linkCopied: 'Enlace copiado al portapapeles', linkFailed: 'No se pudo copiar el enlace'
        },
        de: {
            debug: 'Konsolen-Debug', ytLogo: 'YouTube-Premium-Logo', musicLogo: 'YouTube Music-Premium-Logo',
            gameBlock: 'Spiele blockieren', adBlock: 'Werbung blockieren', on: 'AN', off: 'AUS',
            total: 'Ereignisse insgesamt', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Werbebericht kopieren', reportCopied: 'Werbebericht in die Zwischenablage kopiert',
            reportFailed: 'Automatisches Kopieren fehlgeschlagen - Text unten markieren und kopieren',
            openIssue: 'GitHub-Issue öffnen', feedback: 'GreasyFork-Feedback', close: 'Schließen',
            shortcuts: 'Tastenkürzel', shortcutsHint: 'Klicke auf ein Kürzel und drücke die neuen Tasten. ESC bricht die Aufnahme ab. Ohne Aufnahme schließt ESC das Panel und verwirft die Änderungen.',
            pressKeys: 'Tasten drücken…', resetDefaults: 'Standard wiederherstellen', rememberSpeed: 'Geschwindigkeit bei neuen Videos merken',
            shortcutSeekBack10: '10 Sekunden zurück', shortcutSeekForward10: '10 Sekunden vor',
            shortcutSeekBack30: '30 Sekunden zurück', shortcutSeekForward30: '30 Sekunden vor',
            shortcutSpeedUp: 'Schneller', shortcutSpeedDown: 'Langsamer', shortcutSpeedReset: 'Geschwindigkeit zurücksetzen',
            shortcutCinemaMode: 'Kinomodus', shortcutLoopVideo: 'Video wiederholen', shortcutPip: 'Bild-in-Bild',
            shortcutScreenshot: 'Videobild kopieren', shortcutOpenShortcuts: 'Kürzeleinstellungen',
            frameCopied: 'Videobild in die Zwischenablage kopiert', frameSaved: 'Videobild als PNG gespeichert',
            frameFailed: 'Videobild konnte nicht erfasst werden', pipFailed: 'Bild-in-Bild ist gerade nicht verfügbar',
            shortsBlock: 'Shorts blockieren', touchMenu: 'Touch-Menü', shortcutCopyLink: 'Link an der aktuellen Stelle kopieren',
            shortcutAddBookmark: 'Lesezeichen setzen oder entfernen', shortcutPrevBookmark: 'Zum vorherigen Lesezeichen springen',
            shortcutNextBookmark: 'Zum nächsten Lesezeichen springen', shortcutOpenBookmarks: 'Lesezeichen-Panel',
            bookmarkName: 'Lesezeichenname',
            bookmarks: 'Lesezeichen', bookmarkAdded: 'Lesezeichen gespeichert bei', bookmarkRemoved: 'Lesezeichen entfernt bei',
            noBookmarks: 'Keine Lesezeichen für dieses Video', linkCopied: 'Link in die Zwischenablage kopiert', linkFailed: 'Link konnte nicht kopiert werden'
        },
        fr: {
            debug: 'Débogage console', ytLogo: 'Logo YouTube Premium', musicLogo: 'Logo YouTube Music Premium',
            gameBlock: 'Blocage des jeux', adBlock: 'Blocage des publicités', on: 'ACTIVÉ', off: 'DÉSACTIVÉ',
            total: 'événements au total', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Copier le rapport de pubs', reportCopied: 'Rapport copié dans le presse-papiers',
            reportFailed: "Copie automatique impossible - sélectionnez et copiez le texte ci-dessous",
            openIssue: 'Ouvrir un ticket GitHub', feedback: 'Avis sur GreasyFork', close: 'Fermer',
            shortcuts: 'Raccourcis clavier', shortcutsHint: 'Cliquez sur un raccourci puis appuyez sur les nouvelles touches. ESC annule l’enregistrement. Hors enregistrement, ESC ferme le panneau et annule les modifications.',
            pressKeys: 'Appuyez sur les touches…', resetDefaults: 'Réinitialiser', rememberSpeed: 'Mémoriser la vitesse sur les nouvelles vidéos',
            shortcutSeekBack10: 'Reculer de 10 secondes', shortcutSeekForward10: 'Avancer de 10 secondes',
            shortcutSeekBack30: 'Reculer de 30 secondes', shortcutSeekForward30: 'Avancer de 30 secondes',
            shortcutSpeedUp: 'Accélérer', shortcutSpeedDown: 'Ralentir', shortcutSpeedReset: 'Réinitialiser la vitesse',
            shortcutCinemaMode: 'Mode cinéma', shortcutLoopVideo: 'Lire en boucle', shortcutPip: "Image dans l'image",
            shortcutScreenshot: "Copier l'image vidéo", shortcutOpenShortcuts: 'Réglages des raccourcis',
            frameCopied: 'Image copiée dans le presse-papiers', frameSaved: 'Image enregistrée en PNG',
            frameFailed: "Impossible de capturer l'image", pipFailed: "Image dans l'image n'est pas disponible pour le moment",
            shortsBlock: 'Blocage des Shorts', touchMenu: 'Menu tactile', shortcutCopyLink: 'Copier le lien au moment actuel',
            shortcutAddBookmark: 'Ajouter ou retirer un marqueur', shortcutPrevBookmark: 'Aller au marqueur précédent',
            shortcutNextBookmark: 'Aller au marqueur suivant', shortcutOpenBookmarks: 'Panneau des marqueurs',
            bookmarkName: 'Nom du marqueur',
            bookmarks: 'Marqueurs', bookmarkAdded: 'Marqueur enregistré à', bookmarkRemoved: 'Marqueur supprimé à',
            noBookmarks: 'Aucun marqueur pour cette vidéo', linkCopied: 'Lien copié dans le presse-papiers', linkFailed: 'Impossible de copier le lien'
        },
        ru: {
            debug: 'Отладка в консоли', ytLogo: 'Логотип YouTube Premium', musicLogo: 'Логотип YouTube Music Premium',
            gameBlock: 'Блокировка игр', adBlock: 'Блокировка рекламы', on: 'ВКЛ', off: 'ВЫКЛ',
            total: 'всего событий', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Скопировать отчёт о рекламе', reportCopied: 'Отчёт скопирован в буфер обмена',
            reportFailed: 'Не удалось скопировать автоматически - выделите и скопируйте текст ниже',
            openIssue: 'Открыть issue на GitHub', feedback: 'Отзыв на GreasyFork', close: 'Закрыть',
            shortcuts: 'Горячие клавиши', shortcutsHint: 'Нажмите на сочетание, затем введите новые клавиши. ESC отменяет запись. Без записи ESC закрывает панель и сбрасывает изменения.',
            pressKeys: 'Нажмите клавиши…', resetDefaults: 'Сбросить', rememberSpeed: 'Запоминать скорость для новых видео',
            shortcutSeekBack10: 'Назад на 10 секунд', shortcutSeekForward10: 'Вперёд на 10 секунд',
            shortcutSeekBack30: 'Назад на 30 секунд', shortcutSeekForward30: 'Вперёд на 30 секунд',
            shortcutSpeedUp: 'Ускорить', shortcutSpeedDown: 'Замедлить', shortcutSpeedReset: 'Сбросить скорость',
            shortcutCinemaMode: 'Режим кино', shortcutLoopVideo: 'Повтор видео', shortcutPip: 'Картинка в картинке',
            shortcutScreenshot: 'Копировать кадр', shortcutOpenShortcuts: 'Настройки клавиш',
            frameCopied: 'Кадр скопирован в буфер обмена', frameSaved: 'Кадр сохранён как PNG',
            frameFailed: 'Не удалось захватить кадр', pipFailed: 'Картинка в картинке сейчас недоступна',
            shortsBlock: 'Блокировка Shorts', touchMenu: 'Сенсорное меню', shortcutCopyLink: 'Копировать ссылку на текущем моменте',
            shortcutAddBookmark: 'Добавить или убрать закладку', shortcutPrevBookmark: 'Перейти к предыдущей закладке',
            shortcutNextBookmark: 'Перейти к следующей закладке', shortcutOpenBookmarks: 'Панель закладок',
            bookmarkName: 'Название закладки',
            bookmarks: 'Закладки', bookmarkAdded: 'Закладка сохранена на', bookmarkRemoved: 'Закладка удалена на',
            noBookmarks: 'Для этого видео нет закладок', linkCopied: 'Ссылка скопирована в буфер обмена', linkFailed: 'Не удалось скопировать ссылку'
        },
        'pt-BR': {
            debug: 'Depuração no console', ytLogo: 'Logotipo do YouTube Premium', musicLogo: 'Logotipo do YouTube Music Premium',
            gameBlock: 'Bloqueio de jogos', adBlock: 'Bloqueio de anúncios', on: 'ATIVADO', off: 'DESATIVADO',
            total: 'eventos no total', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Copiar relatório de anúncios', reportCopied: 'Relatório copiado para a área de transferência',
            reportFailed: 'Não foi possível copiar automaticamente - selecione e copie o texto abaixo',
            openIssue: 'Abrir issue no GitHub', feedback: 'Comentários no GreasyFork', close: 'Fechar',
            shortcuts: 'Atalhos de teclado', shortcutsHint: 'Clique em um atalho e pressione as novas teclas. ESC cancela a gravação. Fora da gravação, ESC fecha o painel e descarta as alterações.',
            pressKeys: 'Pressione as teclas…', resetDefaults: 'Restaurar padrões', rememberSpeed: 'Lembrar velocidade em novos vídeos',
            shortcutSeekBack10: 'Voltar 10 segundos', shortcutSeekForward10: 'Avançar 10 segundos',
            shortcutSeekBack30: 'Voltar 30 segundos', shortcutSeekForward30: 'Avançar 30 segundos',
            shortcutSpeedUp: 'Aumentar velocidade', shortcutSpeedDown: 'Diminuir velocidade', shortcutSpeedReset: 'Redefinir velocidade',
            shortcutCinemaMode: 'Modo cinema', shortcutLoopVideo: 'Repetir vídeo', shortcutPip: 'Picture-in-Picture',
            shortcutScreenshot: 'Copiar quadro do vídeo', shortcutOpenShortcuts: 'Configurações de atalhos',
            frameCopied: 'Quadro copiado para a área de transferência', frameSaved: 'Quadro salvo como PNG',
            frameFailed: 'Não foi possível capturar o quadro', pipFailed: 'Picture-in-Picture não está disponível agora',
            shortsBlock: 'Bloqueio de Shorts', touchMenu: 'Menu de toque', shortcutCopyLink: 'Copiar link no momento atual',
            shortcutAddBookmark: 'Adicionar ou remover marcador', shortcutPrevBookmark: 'Ir para o marcador anterior',
            shortcutNextBookmark: 'Ir para o próximo marcador', shortcutOpenBookmarks: 'Painel de marcadores',
            bookmarkName: 'Nome do marcador',
            bookmarks: 'Marcadores', bookmarkAdded: 'Marcador salvo em', bookmarkRemoved: 'Marcador removido em',
            noBookmarks: 'Nenhum marcador para este vídeo', linkCopied: 'Link copiado para a área de transferência', linkFailed: 'Não foi possível copiar o link'
        },
        it: {
            debug: 'Debug in console', ytLogo: 'Logo YouTube Premium', musicLogo: 'Logo YouTube Music Premium',
            gameBlock: 'Blocco dei giochi', adBlock: 'Blocco degli annunci', on: 'ATTIVO', off: 'DISATTIVATO',
            total: 'eventi totali', pass: 'SELFTEST PASS', fail: 'SELFTEST FAIL',
            copyReport: 'Copia rapporto annunci', reportCopied: 'Rapporto copiato negli appunti',
            reportFailed: 'Copia automatica non riuscita: seleziona e copia il testo sotto',
            openIssue: 'Apri issue su GitHub', feedback: 'Feedback su GreasyFork', close: 'Chiudi',
            shortcuts: 'Scorciatoie da tastiera', shortcutsHint: 'Fai clic su una scorciatoia e premi i nuovi tasti. ESC annulla la registrazione. Senza registrazione, ESC chiude il pannello e scarta le modifiche.',
            pressKeys: 'Premi i tasti…', resetDefaults: 'Ripristina', rememberSpeed: 'Ricorda velocità sui nuovi video',
            shortcutSeekBack10: 'Indietro di 10 secondi', shortcutSeekForward10: 'Avanti di 10 secondi',
            shortcutSeekBack30: 'Indietro di 30 secondi', shortcutSeekForward30: 'Avanti di 30 secondi',
            shortcutSpeedUp: 'Aumenta velocità', shortcutSpeedDown: 'Riduci velocità', shortcutSpeedReset: 'Reimposta velocità',
            shortcutCinemaMode: 'Modalità cinema', shortcutLoopVideo: 'Ripeti video', shortcutPip: 'Picture-in-Picture',
            shortcutScreenshot: 'Copia fotogramma', shortcutOpenShortcuts: 'Impostazioni scorciatoie',
            frameCopied: 'Fotogramma copiato negli appunti', frameSaved: 'Fotogramma salvato come PNG',
            frameFailed: 'Impossibile catturare il fotogramma', pipFailed: 'Picture-in-Picture non è disponibile al momento',
            shortsBlock: 'Blocco Shorts', touchMenu: 'Menu touch', shortcutCopyLink: 'Copia link al momento attuale',
            shortcutAddBookmark: 'Aggiungi o rimuovi segnalibro', shortcutPrevBookmark: 'Vai al segnalibro precedente',
            shortcutNextBookmark: 'Vai al segnalibro successivo', shortcutOpenBookmarks: 'Pannello segnalibri',
            bookmarkName: 'Nome del segnalibro',
            bookmarks: 'Segnalibri', bookmarkAdded: 'Segnalibro salvato a', bookmarkRemoved: 'Segnalibro rimosso a',
            noBookmarks: 'Nessun segnalibro per questo video', linkCopied: 'Link copiato negli appunti', linkFailed: 'Impossibile copiare il link'
        }
    };

    function detectLanguage() {
        const list = (navigator.languages && navigator.languages.length)
            ? navigator.languages
            : [navigator.language || 'en'];
        for (const tag of list) {
            const lower = String(tag).toLowerCase();
            if (lower.indexOf('pt') === 0) return 'pt-BR';
            const base = lower.split('-')[0];
            if (I18N[base]) return base;
        }
        return 'en';
    }

    const T = I18N[detectLanguage()];

    const MENU_ITEMS = ['debug', 'ytLogo', 'musicLogo', 'gameBlock', 'shortsBlock', 'touchMenu', 'adBlock'];
    const menuIds = {};

    function applyOptions() {
        const style = document.getElementById(AD_STYLE_ID);
        if (!config.adBlock) {
            if (style) style.remove();
        } else if (!style) {
            try { installAdStyles(); } catch (e) {}
        }
        try { applyShortsMode(); } catch (e) {}
        try { refreshTouchBar(); } catch (e) {}
    }

    const SHORTS_STYLE_ID = 'nexus-shorts-style';
    const SHORTS_SELECTORS = [
        'ytd-reel-shelf-renderer',
        'ytd-rich-shelf-renderer[is-shorts]',
        'ytd-rich-section-renderer:has(ytd-reel-shelf-renderer)',
        'ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts])',
        'ytd-guide-entry-renderer:has(a[title="Shorts"])',
        'ytd-guide-entry-renderer:has(a[href^="/shorts"])',
        'ytd-guide-entry-renderer:has(a[href*="youtube.com/shorts"])',
        'ytd-mini-guide-entry-renderer[aria-label="Shorts"]',
        'ytd-mini-guide-entry-renderer[title="Shorts"]',
        'ytd-mini-guide-entry-renderer:has(a[href^="/shorts"])',
        'ytd-mini-guide-entry-renderer:has(a[href*="youtube.com/shorts"])',
        'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])',
        'ytd-mini-guide-entry-renderer:has(a[aria-label="Shorts"])',
        'ytd-video-renderer:has(a[href^="/shorts/"])',
        'ytd-grid-video-renderer:has(a[href^="/shorts/"])',
        'ytd-rich-item-renderer:has(a[href^="/shorts/"])',
        'ytd-compact-video-renderer:has(a[href^="/shorts/"])',
        'ytmusic-guide-entry-renderer:has(a[href^="/shorts/"])',
        'ytmusic-carousel-shelf-renderer:has(a[href^="/shorts/"])'
    ];

    function redirectShorts() {
        if (!config.shortsBlock) return;
        const match = location.pathname.match(/^\/shorts\/([^/?#]+)/);
        if (match) location.replace('https://www.youtube.com/watch?v=' + encodeURIComponent(match[1]));
    }

    function applyShortsMode() {
        if (!document.head) {
            setTimeout(applyShortsMode, 50);
            return;
        }
        const existing = document.getElementById(SHORTS_STYLE_ID);
        if (config.shortsBlock) {
            if (!existing) {
                const style = document.createElement('style');
                style.id = SHORTS_STYLE_ID;
                style.textContent = SHORTS_SELECTORS.join(',\n') + ' { display: none !important; }';
                document.head.appendChild(style);
            }
            redirectShorts();
        } else if (existing) {
            existing.remove();
        }
    }

    function buildMenu() {
        if (!registerMenu) return;
        MENU_ITEMS.forEach(key => {
            if (menuIds[key] !== undefined && unregisterMenu) {
                try { unregisterMenu(menuIds[key]); } catch (e) {}
            }
            try {
                menuIds[key] = registerMenu(
                    `Nexus Patch → ${T[key]}: ${config[key] ? T.on : T.off}`,
                    () => toggleOption(key)
                );
            } catch (e) {}
        });
        if (menuIds.copyReport !== undefined && unregisterMenu) {
            try { unregisterMenu(menuIds.copyReport); } catch (e) {}
        }
        try {
            menuIds.copyReport = registerMenu(`Nexus Patch → ${T.copyReport}`, () => copyAdReport());
        } catch (e) {}
        if (menuIds.shortcuts !== undefined && unregisterMenu) {
            try { unregisterMenu(menuIds.shortcuts); } catch (e) {}
        }
        try {
            menuIds.shortcuts = registerMenu(`Nexus Patch → ${T.shortcuts}`, () => toggleShortcutPanel());
        } catch (e) {}
        if (menuIds.bookmarks !== undefined && unregisterMenu) {
            try { unregisterMenu(menuIds.bookmarks); } catch (e) {}
        }
        try {
            menuIds.bookmarks = registerMenu(`Nexus Patch → ${T.bookmarks}`, () => toggleBookmarksPanel());
        } catch (e) {}
    }

    function toggleOption(key) {
        config[key] = !config[key];
        writeOption('nx.' + key, config[key]);
        applyOptions();
        buildMenu();
        adDebug.push('option', { source: key, enabled: config[key] });
        if (key === 'ytLogo' || key === 'musicLogo') refreshBranding();
    }

    const LOGO_MAIN = "data:image/svg+xml,%3Csvg xmlns:dc=\'http://purl.org/dc/elements/1.1/\' xmlns:cc=\'http://creativecommons.org/ns%23\' xmlns:rdf=\'http://www.w3.org/1999/02/22-rdf-syntax-ns%23\' xmlns:svg=\'http://www.w3.org/2000/svg\' xmlns=\'http://www.w3.org/2000/svg\' id=\'SVGRoot\' version=\'1.1\' viewBox=\'0 0 846 174\' height=\'80px\' width=\'391px\'%3E%3Cdefs id=\'defs855\'%3E%3Cstyle id=\'style2\' /%3E%3C/defs%3E%3Cmetadata id=\'metadata858\'%3E%3Crdf:RDF%3E%3Ccc:Work rdf:about=\'\'%3E%3Cdc:format%3Eimage/svg+xml%3C/dc:format%3E%3Cdc:type rdf:resource=\'http://purl.org/dc/dcmitype/StillImage\' /%3E%3Cdc:title%3E%3C/dc:title%3E%3C/cc:Work%3E%3C/rdf:RDF%3E%3C/metadata%3E%3Cg id=\'layer1\'%3E%3Cg transform=\'translate(0,0.36)\' data-name=\'Layer 2\' id=\'Layer_2\'%3E%3Cg data-name=\'Layer 1\' id=\'Layer_1-2\'%3E%3Cpath style=\'fill:%23ff0000\' id=\'path6\' d=\'M 242.88,27.11 A 31.07,31.07 0 0 0 220.95,5.18 C 201.6,0 124,0 124,0 124,0 46.46,0 27.11,5.18 A 31.07,31.07 0 0 0 5.18,27.11 C 0,46.46 0,86.82 0,86.82 c 0,0 0,40.36 5.18,59.71 a 31.07,31.07 0 0 0 21.93,21.93 c 19.35,5.18 96.92,5.18 96.92,5.18 0,0 77.57,0 96.92,-5.18 a 31.07,31.07 0 0 0 21.93,-21.93 c 5.18,-19.35 5.18,-59.71 5.18,-59.71 0,0 0,-40.36 -5.18,-59.71 z\' /%3E%3Cpath style=\'fill:%23ffffff\' id=\'path8\' d=\'M 99.22,124.03 163.67,86.82 99.22,49.61 Z\' /%3E%3Cpath style=\'fill:%23282828\' id=\'path10\' d=\'m 358.29,55.1 v 6 c 0,30 -13.3,47.53 -42.39,47.53 h -4.43 v 52.5 H 287.71 V 12.36 H 318 c 27.7,0 40.29,11.71 40.29,42.74 z m -25,2.13 c 0,-21.64 -3.9,-26.78 -17.38,-26.78 h -4.43 v 60.48 h 4.08 c 12.77,0 17.74,-9.22 17.74,-29.26 z m 81.22,-6.56 -1.24,28.2 c -10.11,-2.13 -18.45,-0.53 -22.17,6 v 76.26 H 367.52 V 52.44 h 18.8 L 388.45,76 h 0.89 c 2.48,-17.2 10.46,-25.89 20.75,-25.89 a 22.84,22.84 0 0 1 4.42,0.56 z M 441.64,115 v 5.5 c 0,19.16 1.06,25.72 9.22,25.72 7.8,0 9.58,-6 9.75,-18.44 l 21.1,1.24 c 1.6,23.41 -10.64,33.87 -31.39,33.87 -25.18,0 -32.63,-16.49 -32.63,-46.46 v -19 c 0,-31.57 8.34,-47 33.34,-47 25.18,0 31.57,13.12 31.57,45.93 V 115 Z m 0,-22.35 v 7.8 h 17.91 V 92.7 c 0,-20 -1.42,-25.72 -9,-25.72 -7.58,0 -8.91,5.86 -8.91,25.72 z M 604.45,79 v 82.11 H 580 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8.16,2.48 -10.82,7.09 a 35.59,35.59 0 0 1 0.18,4.43 v 82.11 H 537.24 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8,2.48 -10.64,6.92 v 86.72 H 494.5 V 52.44 h 19.33 L 516,66.28 h 0.35 c 5.5,-10.46 14.37,-16.14 24.83,-16.14 10.29,0 16.14,5.14 18.8,14.37 5.68,-9.4 14.19,-14.37 23.94,-14.37 14.86,0 20.53,10.64 20.53,28.86 z m 12.24,-54.4 c 0,-11.71 4.26,-15.07 13.3,-15.07 9.22,0 13.3,3.9 13.3,15.07 0,12.06 -4.08,15.08 -13.3,15.08 -9.04,-0.01 -13.3,-3.02 -13.3,-15.08 z m 1.42,27.84 h 23.41 v 108.72 h -23.41 z m 103.39,0 v 108.72 h -19.15 l -2.13,-13.3 h -0.53 c -5.5,10.64 -13.48,15.07 -23.41,15.07 -14.54,0 -21.11,-9.22 -21.11,-29.26 V 52.44 h 24.47 v 79.81 c 0,9.58 2,13.48 6.92,13.48 A 12.09,12.09 0 0 0 697,138.81 V 52.44 Z M 845.64,79 v 82.11 H 821.17 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8.16,2.48 -10.82,7.09 A 35.59,35.59 0 0 1 802.9,79 v 82.11 H 778.43 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8,2.48 -10.64,6.92 v 86.72 H 735.69 V 52.44 H 755 l 2.13,13.83 h 0.35 c 5.5,-10.46 14.37,-16.14 24.83,-16.14 10.29,0 16.14,5.14 18.8,14.37 5.68,-9.4 14.19,-14.37 23.94,-14.37 14.95,0.01 20.59,10.65 20.59,28.87 z\' /%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E%0A";
    const LOGO_SMALL = "data:image/svg+xml,%3Csvg xmlns:dc=\'http://purl.org/dc/elements/1.1/\' xmlns:cc=\'http://creativecommons.org/ns%23\' xmlns:rdf=\'http://www.w3.org/1999/02/22-rdf-syntax-ns%23\' xmlns:svg=\'http://www.w3.org/2000/svg\' xmlns=\'http://www.w3.org/2000/svg\' id=\'SVGRoot\' version=\'1.1\' viewBox=\'0 0 846 174\' height=\'24px\' width=\'98px\'%3E%3Cdefs id=\'defs855\'%3E%3Cstyle id=\'style2\' /%3E%3C/defs%3E%3Cmetadata id=\'metadata858\'%3E%3Crdf:RDF%3E%3Ccc:Work rdf:about=\'\'%3E%3Cdc:format%3Eimage/svg+xml%3C/dc:format%3E%3Cdc:type rdf:resource=\'http://purl.org/dc/dcmitype/StillImage\' /%3E%3Cdc:title%3E%3C/dc:title%3E%3C/cc:Work%3E%3C/rdf:RDF%3E%3C/metadata%3E%3Cg id=\'layer1\'%3E%3Cg transform=\'translate(0,0.36)\' data-name=\'Layer 2\' id=\'Layer_2\'%3E%3Cg data-name=\'Layer 1\' id=\'Layer_1-2\'%3E%3Cpath style=\'fill:%23ff0000\' id=\'path6\' d=\'M 242.88,27.11 A 31.07,31.07 0 0 0 220.95,5.18 C 201.6,0 124,0 124,0 124,0 46.46,0 27.11,5.18 A 31.07,31.07 0 0 0 5.18,27.11 C 0,46.46 0,86.82 0,86.82 c 0,0 0,40.36 5.18,59.71 a 31.07,31.07 0 0 0 21.93,21.93 c 19.35,5.18 96.92,5.18 96.92,5.18 0,0 77.57,0 96.92,-5.18 a 31.07,31.07 0 0 0 21.93,-21.93 c 5.18,-19.35 5.18,-59.71 5.18,-59.71 0,0 0,-40.36 -5.18,-59.71 z\' /%3E%3Cpath style=\'fill:%23ffffff\' id=\'path8\' d=\'M 99.22,124.03 163.67,86.82 99.22,49.61 Z\' /%3E%3Cpath style=\'fill:%23ffffff\' id=\'path10\' d=\'m 358.29,55.1 v 6 c 0,30 -13.3,47.53 -42.39,47.53 h -4.43 v 52.5 H 287.71 V 12.36 H 318 c 27.7,0 40.29,11.71 40.29,42.74 z m -25,2.13 c 0,-21.64 -3.9,-26.78 -17.38,-26.78 h -4.43 v 60.48 h 4.08 c 12.77,0 17.74,-9.22 17.74,-29.26 z m 81.22,-6.56 -1.24,28.2 c -10.11,-2.13 -18.45,-0.53 -22.17,6 v 76.26 H 367.52 V 52.44 h 18.8 L 388.45,76 h 0.89 c 2.48,-17.2 10.46,-25.89 20.75,-25.89 a 22.84,22.84 0 0 1 4.42,0.56 z M 441.64,115 v 5.5 c 0,19.16 1.06,25.72 9.22,25.72 7.8,0 9.58,-6 9.75,-18.44 l 21.1,1.24 c 1.6,23.41 -10.64,33.87 -31.39,33.87 -25.18,0 -32.63,-16.49 -32.63,-46.46 v -19 c 0,-31.57 8.34,-47 33.34,-47 25.18,0 31.57,13.12 31.57,45.93 V 115 Z m 0,-22.35 v 7.8 h 17.91 V 92.7 c 0,-20 -1.42,-25.72 -9,-25.72 -7.58,0 -8.91,5.86 -8.91,25.72 z M 604.45,79 v 82.11 H 580 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8.16,2.48 -10.82,7.09 a 35.59,35.59 0 0 1 0.18,4.43 v 82.11 H 537.24 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8,2.48 -10.64,6.92 v 86.72 H 494.5 V 52.44 h 19.33 L 516,66.28 h 0.35 c 5.5,-10.46 14.37,-16.14 24.83,-16.14 10.29,0 16.14,5.14 18.8,14.37 5.68,-9.4 14.19,-14.37 23.94,-14.37 14.86,0 20.53,10.64 20.53,28.86 z m 12.24,-54.4 c 0,-11.71 4.26,-15.07 13.3,-15.07 9.22,0 13.3,3.9 13.3,15.07 0,12.06 -4.08,15.08 -13.3,15.08 -9.04,-0.01 -13.3,-3.02 -13.3,-15.08 z m 1.42,27.84 h 23.41 v 108.72 h -23.41 z m 103.39,0 v 108.72 h -19.15 l -2.13,-13.3 h -0.53 c -5.5,10.64 -13.48,15.07 -23.41,15.07 -14.54,0 -21.11,-9.22 -21.11,-29.26 V 52.44 h 24.47 v 79.81 c 0,9.58 2,13.48 6.92,13.48 A 12.09,12.09 0 0 0 697,138.81 V 52.44 Z M 845.64,79 v 82.11 H 821.17 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8.16,2.48 -10.82,7.09 A 35.59,35.59 0 0 1 802.9,79 v 82.11 H 778.43 V 80.82 c 0,-8.87 -2.31,-13.3 -7.63,-13.3 -4.26,0 -8,2.48 -10.64,6.92 v 86.72 H 735.69 V 52.44 H 755 l 2.13,13.83 h 0.35 c 5.5,-10.46 14.37,-16.14 24.83,-16.14 10.29,0 16.14,5.14 18.8,14.37 5.68,-9.4 14.19,-14.37 23.94,-14.37 14.95,0.01 20.59,10.65 20.59,28.87 z\' /%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E%0A";

    // =========================
    //         YouTube
    // =========================
    
    const YT_LOGO_STYLE_ID = 'nexus-yt-logo-style';
    const ytLogoOriginals = new WeakMap();
    let ytLogoApplied = false;
    let ytPremiumRemoved = false;
    let ytObserver = null;

    function buildYtLogoStyle() {
        const css = `
                #logo-container .logo,
                .footer-logo-icon,
                #logo-icon,
                #logo-icon-container {
                    width: 98px !important;
                    margin-left: 5px;
                    margin-right: 5px;
                    content: url("${LOGO_MAIN}") !important;
                }

                html[dark] #logo-icon,
                html[dark] #logo-icon-container {
                    width: 98px !important;
                    content: url("${LOGO_SMALL}") !important;
                }
            `;
        const style = document.createElement("style");
        style.id = YT_LOGO_STYLE_ID;
        style.textContent = css;
        return style;
    }

    function restoreYtLogos() {
        ytLogoApplied = false;
        document.querySelectorAll('ytd-logo > yt-icon > span > div > svg').forEach(svg => {
            const saved = ytLogoOriginals.get(svg);
            if (!saved) return;
            svg.innerHTML = saved.html;
            svg.setAttribute('width', saved.width);
            svg.setAttribute('viewBox', saved.viewBox);
            const logoParent = svg.closest('ytd-logo');
            if (logoParent) {
                if (saved.redLogo === null) logoParent.removeAttribute('is-red-logo');
                else logoParent.setAttribute('is-red-logo', saved.redLogo);
            }
            ytLogoOriginals.delete(svg);
        });
    }

    function applyYtBranding() {
        if (!document.head) {
            setTimeout(applyYtBranding, 50);
            return;
        }
        const existing = document.getElementById(YT_LOGO_STYLE_ID);
        if (config.ytLogo) {
            if (!existing) document.head.appendChild(buildYtLogoStyle());
        } else {
            if (existing) existing.remove();
            restoreYtLogos();
        }
        startYtObserver();
    }

    function startYtObserver() {
        if (!document.body) {
            setTimeout(startYtObserver, 50);
            return;
        }
        if (ytObserver) {
            try { ytObserver.disconnect(); } catch (e) {}
        }
        ytObserver = new MutationObserver(ytBrandingCallback);
        ytObserver.observe(document.body, { childList: true, subtree: true });
        ytBrandingCallback();
    }

    function ytBrandingCallback() {
            const signInBtn = document.querySelector("a[href^='https://accounts.google.com']");
            if (signInBtn) {
                if (ytObserver) ytObserver.disconnect();
                return;
            }

            if (config.ytLogo && !ytLogoApplied) {
                const pfp = document.querySelector("#avatar-btn");
                let ytdLogos = document.querySelectorAll("ytd-logo > yt-icon > span > div");
                if (pfp && ytdLogos.length > 0) {
                    setTimeout(() => {
                        ytdLogos = document.querySelectorAll("ytd-logo > yt-icon > span > div");
                        ytdLogos.forEach(ytdLogo => {
                            const ytdLogoSvg = ytdLogo.querySelector("svg");
                            if (ytdLogoSvg) {
                                if (!ytLogoOriginals.has(ytdLogoSvg)) {
                                    const origParent = ytdLogoSvg.closest('ytd-logo');
                                    ytLogoOriginals.set(ytdLogoSvg, {
                                        html: ytdLogoSvg.innerHTML,
                                        width: ytdLogoSvg.getAttribute('width') || '101',
                                        viewBox: ytdLogoSvg.getAttribute('viewBox') || '0 0 101 20',
                                        redLogo: origParent ? origParent.getAttribute('is-red-logo') : null
                                    });
                                }
                                ytdLogoSvg.setAttribute('width', '101');
                                ytdLogoSvg.setAttribute('viewBox', '0 0 101 20');
                                const logoParent = ytdLogoSvg.closest('ytd-logo');
                                if (logoParent) logoParent.setAttribute('is-red-logo', '');
                                ytdLogoSvg.innerHTML = '<g><path d="M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z" fill="#FF0033"/><path d="M19 10L11.5 5.75V14.25L19 10Z" fill="white"/></g><g id="youtube-paths_yt19"><path d="M32.1819 2.10016V18.9002H34.7619V12.9102H35.4519C38.8019 12.9102 40.5619 11.1102 40.5619 7.57016V6.88016C40.5619 3.31016 39.0019 2.10016 35.7219 2.10016H32.1819ZM37.8619 7.63016C37.8619 10.0002 37.1419 11.0802 35.4019 11.0802H34.7619V3.95016H35.4519C37.4219 3.95016 37.8619 4.76016 37.8619 7.13016V7.63016Z"/><path d="M41.982 18.9002H44.532V10.0902C44.952 9.37016 45.992 9.05016 47.302 9.32016L47.462 6.33016C47.292 6.31016 47.142 6.29016 47.002 6.29016C45.802 6.29016 44.832 7.20016 44.342 8.86016H44.162L43.952 6.54016H41.982V18.9002Z"/><path d="M55.7461 11.5002C55.7461 8.52016 55.4461 6.31016 52.0161 6.31016C48.7861 6.31016 48.0661 8.46016 48.0661 11.6202V13.7902C48.0661 16.8702 48.7261 19.1102 51.9361 19.1102C54.4761 19.1102 55.7861 17.8402 55.6361 15.3802L53.3861 15.2602C53.3561 16.7802 53.0061 17.4002 51.9961 17.4002C50.7261 17.4002 50.6661 16.1902 50.6661 14.3902V13.5502H55.7461V11.5002ZM51.9561 7.97016C53.1761 7.97016 53.2661 9.12016 53.2661 11.0702V12.0802H50.6661V11.0702C50.6661 9.14016 50.7461 7.97016 51.9561 7.97016Z"/><path d="M60.1945 18.9002V8.92016C60.5745 8.39016 61.1945 8.07016 61.7945 8.07016C62.5645 8.07016 62.8445 8.61016 62.8445 9.69016V18.9002H65.5045L65.4845 8.93016C65.8545 8.37016 66.4845 8.04016 67.1045 8.04016C67.7745 8.04016 68.1445 8.61016 68.1445 9.69016V18.9002H70.8045V9.49016C70.8045 7.28016 70.0145 6.27016 68.3445 6.27016C67.1845 6.27016 66.1945 6.69016 65.2845 7.67016C64.9045 6.76016 64.1545 6.27016 63.0845 6.27016C61.8745 6.27016 60.7345 6.79016 59.9345 7.76016H59.7845L59.5945 6.54016H57.5445V18.9002H60.1945Z"/><path d="M74.0858 4.97016C74.9858 4.97016 75.4058 4.67016 75.4058 3.43016C75.4058 2.27016 74.9558 1.91016 74.0858 1.91016C73.2058 1.91016 72.7758 2.23016 72.7758 3.43016C72.7758 4.67016 73.1858 4.97016 74.0858 4.97016ZM72.8658 18.9002H75.3958V6.54016H72.8658V18.9002Z"/><path d="M79.9516 19.0902C81.4116 19.0902 82.3216 18.4802 83.0716 17.3802H83.1816L83.2916 18.9002H85.2816V6.54016H82.6416V16.4702C82.3616 16.9602 81.7116 17.3202 81.1016 17.3202C80.3316 17.3202 80.0916 16.7102 80.0916 15.6902V6.54016H77.4616V15.8102C77.4616 17.8202 78.0416 19.0902 79.9516 19.0902Z"/><path d="M90.0031 18.9002V8.92016C90.3831 8.39016 91.0031 8.07016 91.6031 8.07016C92.3731 8.07016 92.6531 8.61016 92.6531 9.69016V18.9002H95.3131L95.2931 8.93016C95.6631 8.37016 96.2931 8.04016 96.9131 8.04016C97.5831 8.04016 97.9531 8.61016 97.9531 9.69016V18.9002H100.613V9.49016C100.613 7.28016 99.8231 6.27016 98.1531 6.27016C96.9931 6.27016 96.0031 6.69016 95.0931 7.67016C94.7131 6.76016 93.9631 6.27016 92.8931 6.27016C91.6831 6.27016 90.5431 6.79016 89.7431 7.76016H89.5931L89.4031 6.54016H87.3531V18.9002H90.0031Z"/></g>';
                            }
                        });
                        ytLogoApplied = true;
                    }, 50);
                }
            }

            if (!ytPremiumRemoved) {
                const premiumLink = document.querySelector('a#endpoint[href="/premium"]');
                if (premiumLink) {
                    const entryToRemove = premiumLink.closest('ytd-guide-entry-renderer');
                    if (entryToRemove) {
                        entryToRemove.remove();
                        ytPremiumRemoved = true;
                    }
                }
            }

        if ((!config.ytLogo || ytLogoApplied) && ytPremiumRemoved && ytObserver) {
            ytObserver.disconnect();
        }
    }

    // =========================
    //       YouTube Music
    // =========================
    
    const musicLogoOriginals = new WeakMap();
    let refreshMusicLogos = () => {};

    function refreshBranding() {
        if (location.hostname.includes('music.youtube.com')) {
            refreshMusicLogos();
        } else {
            applyYtBranding();
        }
    }

    function setupYouTubeMusicObserver() {
        const MUSIC_LOGO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="98.543" height="24" fill="none"><clipPath id="a"><path d="M0 0h77v26H0Z"/></clipPath><g clip-path="url(#a)" transform="scale(.92308)"><path fill="#f03" d="M13 26c7.176 0 13-5.824 13-13S20.176 0 13 0 0 5.824 0 13s5.824 13 13 13"/><path stroke="#fff" d="M20.5 13c0 4.144-3.356 7.5-7.5 7.5A7.5 7.5 0 0 1 5.5 13c0-4.144 3.356-7.5 7.5-7.5s7.5 3.356 7.5 7.5z"/><path fill="#fff" d="m17.75 13-7.5-4.25v8.5z"/></g><g style="display:inherit;fill:#fff;fill-opacity:1"><path d="M32.182 2.1v16.8h2.58v-5.99h.69c3.35 0 5.11-1.8 5.11-5.34v-.69c0-3.57-1.56-4.78-4.84-4.78zm5.68 5.53c0 2.37-.72 3.45-2.46 3.45h-.64V3.95h.69c1.97 0 2.41.81 2.41 3.18zM41.982 18.9h2.55v-8.81c.42-.72 1.46-1.04 2.77-.77l.16-2.99c-.17-.02-.32-.04-.46-.04-1.2 0-2.17.91-2.66 2.57h-.18l-.21-2.32h-1.97zM55.746 11.5c0-2.98-.3-5.19-3.73-5.19-3.23 0-3.95 2.15-3.95 5.31v2.17c0 3.08.66 5.32 3.87 5.32 2.54 0 3.85-1.27 3.7-3.73l-2.25-.12c-.03 1.52-.38 2.14-1.39 2.14-1.27 0-1.33-1.21-1.33-3.01v-.84h5.08zm-3.79-3.53c1.22 0 1.31 1.15 1.31 3.1v1.01h-2.6v-1.01c0-1.93.08-3.1 1.29-3.1M60.195 18.9V8.92c.38-.53 1-.85 1.6-.85.77 0 1.05.54 1.05 1.62v9.21h2.66l-.02-9.97c.37-.56 1-.89 1.62-.89.67 0 1.04.57 1.04 1.65v9.21h2.66V9.49c0-2.21-.79-3.22-2.46-3.22-1.16 0-2.15.42-3.06 1.4-.38-.91-1.13-1.4-2.2-1.4-1.21 0-2.35.52-3.15 1.49h-.15l-.19-1.22h-2.05V18.9ZM74.086 4.97c.9 0 1.32-.3 1.32-1.54 0-1.16-.45-1.52-1.32-1.52-.88 0-1.31.32-1.31 1.52 0 1.24.41 1.54 1.31 1.54m-1.22 13.93h2.53V6.54h-2.53zM79.952 19.09c1.46 0 2.37-.61 3.12-1.71h.11l.11 1.52h1.99V6.54h-2.64v9.93c-.28.49-.93.85-1.54.85-.77 0-1.01-.61-1.01-1.63V6.54h-2.63v9.27c0 2.01.58 3.28 2.49 3.28M90.003 18.9V8.92c.38-.53 1-.85 1.6-.85.77 0 1.05.54 1.05 1.62v9.21h2.66l-.02-9.97c.37-.56 1-.89 1.62-.89.67 0 1.04.57 1.04 1.65v9.21h2.66V9.49c0-2.21-.79-3.22-2.46-3.22-1.16 0-2.15.42-3.06 1.4-.38-.91-1.13-1.4-2.2-1.4-1.21 0-2.35.52-3.15 1.49h-.15l-.19-1.22h-2.05V18.9Z" style="fill:#fff;fill-opacity:1" transform="matrix(.92322 0 0 .9259 -1.911 2.734)"/></g></svg>';

        function updateMusicLogo() {
            const ytMusicLogos = document.querySelectorAll("ytmusic-logo > a, ytmusic-logo, .ytmusic-nav-bar ytmusic-logo");
            ytMusicLogos.forEach(ytMusicLogo => {
                if (!config.musicLogo) {
                    const saved = musicLogoOriginals.get(ytMusicLogo);
                    if (saved === undefined) return;
                    ytMusicLogo.innerHTML = saved;
                    delete ytMusicLogo.dataset.logoModified;
                    musicLogoOriginals.delete(ytMusicLogo);
                    return;
                }
                if (!ytMusicLogo.dataset.logoModified) {
                    musicLogoOriginals.set(ytMusicLogo, ytMusicLogo.innerHTML);
                    ytMusicLogo.innerHTML = MUSIC_LOGO_SVG;
                    ytMusicLogo.dataset.logoModified = 'true';
                }
            });
        }

        refreshMusicLogos = updateMusicLogo;

        const observer = new MutationObserver(() => {
            updateMusicLogo();
        });

        observer.observe(document.body, { childList: true, subtree: true });
        updateMusicLogo();

        let upgradeButtonRemoved = false;
        const upgradePattern = /upgrade|nâng\s*cấp|アップグレード|升级|升級|обновить|aktualisier(?:en|ung)|mise\s*à\s*niveau|actualización|aggiorn(?:a|are)|uaktualnij|bijwerken|업그레이드|atualiza[cç][ãa]o|zur?ücksetzen|actualizare|opgradering|melhorar/i;

        const upgradeObserver = new MutationObserver(() => {
            if (upgradeButtonRemoved) return;
            const guideEntries = document.querySelectorAll('ytmusic-guide-entry-renderer yt-formatted-string.title');
            for (const entryTitle of guideEntries) {
                const titleText = entryTitle.textContent.trim();
                if (upgradePattern.test(titleText)) {
                    const entryToRemove = entryTitle.closest('ytmusic-guide-entry-renderer');
                    if (entryToRemove) {
                        entryToRemove.remove();
                        upgradeButtonRemoved = true;
                        break;
                    }
                }
            }
        });
        upgradeObserver.observe(document.body, { childList: true, subtree: true });
    }

    // =========================
    //        Ad Filter
    // =========================

    const AD_DEBUG_MAX = 400;
    const adDebug = {
        events: [],
        push(type, detail) {
            const entry = { at: new Date().toLocaleTimeString(), type, detail };
            this.events.push(entry);
            if (this.events.length > AD_DEBUG_MAX) this.events.shift();
            if (config.debug) {
                console.log('%c[NexusPatch]', 'color:#e01e37;font-weight:700', type, detail || {});
            }
            try {
                PAGE.dispatchEvent(new CustomEvent('nexus-ad-debug', { detail: entry }));
            } catch (e) {}
        },
        summary() {
            const rows = {};
            this.events.forEach(entry => {
                const key = entry.type + (entry.detail && entry.detail.source ? `:${entry.detail.source}` : '');
                rows[key] = (rows[key] || 0) + 1;
            });
            return rows;
        }
    };
    PAGE.__nexusAdBlockDebug = adDebug;
    PAGE.nexusAdReport = () => {
        const summary = adDebug.summary();
        console.table(summary);
        console.log(`[NexusPatch] ${T.total}:`, adDebug.events.length);
        return summary;
    };
    PAGE.nexusAdSelfTest = () => {
        const payload = '{"playerAds":[{"x":1}],"adPlacements":[{"x":1}],"adBreakHeartbeatParams":"t","keep":{"ok":true}}';
        const parsed = JSON.parse(payload);
        const clean = !('playerAds' in parsed) && !('adPlacements' in parsed) &&
            !('adBreakHeartbeatParams' in parsed) && parsed.keep && parsed.keep.ok === true;
        console.log(`[NexusPatch] ${clean ? T.pass : T.fail}`, parsed);
        return clean;
    };

    const SCRIPT_VERSION = '5.7.0';
    const REPORT_ISSUE_URL = 'https://github.com/enswrdev/yt-nexuspatch/issues/new';
    const REPORT_FEEDBACK_URL = 'https://greasyfork.org/scripts/596625/feedback';
    const REPORT_EVENT_LIMIT = 40;

    function collectAdReport() {
        const player = document.getElementById('movie_player');
        const video = player ? player.querySelector('video') : null;
        const summary = adDebug.summary();
        const present = [];
        AD_NODE_SELECTORS.forEach(selector => {
            try {
                const count = document.querySelectorAll(selector).length;
                if (count) present.push(selector + ' x' + count);
            } catch (e) {}
        });
        const lines = [];
        lines.push('### Nexus Patch ad report');
        lines.push('');
        lines.push('- Script version: ' + SCRIPT_VERSION);
        lines.push('- Time: ' + new Date().toISOString());
        lines.push('- Page: ' + location.href);
        lines.push('- Platform: ' + (location.hostname.includes('music.youtube.com') ? 'YouTube Music' : 'YouTube'));
        lines.push('- Browser: ' + navigator.userAgent);
        lines.push('- Languages: ' + ((navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language]).join(', '));
        lines.push('- Options: ' + MENU_ITEMS.map(key => key + '=' + (config[key] ? 'on' : 'off')).join(', '));
        lines.push('- Player: ' + (player ? (player.classList.contains('ad-showing') ? 'ad-showing' : 'idle') : 'not found'));
        if (video) {
            lines.push('- Video: ' + Math.round(video.currentTime || 0) + 's / ' + Math.round(video.duration || 0) +
                's, rate ' + video.playbackRate + ', muted ' + video.muted + ', paused ' + video.paused);
        }
        lines.push('- Enforcement dialog present: ' + (document.querySelector('ytd-enforcement-message-view-model') ? 'yes' : 'no'));
        lines.push('- Ad nodes still in DOM: ' + (present.length ? present.join(', ') : 'none'));
        lines.push('- Total events captured: ' + adDebug.events.length);
        lines.push('');
        lines.push('### Event counts');
        lines.push('');
        const counts = Object.keys(summary);
        if (counts.length) counts.forEach(key => lines.push('- ' + key + ': ' + summary[key]));
        else lines.push('- (none)');
        lines.push('');
        lines.push('### Last ' + Math.min(REPORT_EVENT_LIMIT, adDebug.events.length) + ' events');
        lines.push('');
        lines.push('```text');
        adDebug.events.slice(-REPORT_EVENT_LIMIT).forEach(entry => {
            let detail = '';
            try { detail = entry.detail ? ' ' + JSON.stringify(entry.detail) : ''; } catch (e) {}
            lines.push(entry.at + ' ' + entry.type + detail);
        });
        lines.push('```');
        lines.push('');
        lines.push('_Report generated by Nexus Patch. Remove anything you consider private before submitting._');
        return lines.join('\n');
    }

    function copyTextFallback(text) {
        try {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
            (document.body || document.documentElement).appendChild(area);
            area.select();
            const ok = document.execCommand('copy');
            area.remove();
            return ok;
        } catch (e) {
            return false;
        }
    }

    function reportIssueUrl(report) {
        const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
        const title = '[Ad report] ' + location.hostname + ' — ' + stamp;
        const body = report.length > 6000
            ? report.slice(0, 6000) + '\n\n_(trimmed to fit the URL - paste the full clipboard text if needed)_'
            : report;
        return REPORT_ISSUE_URL + '?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body);
    }

    function showReportPanel(report, copied) {
        const previous = document.getElementById('nexus-report-panel');
        if (previous) previous.remove();
        const panel = document.createElement('div');
        panel.id = 'nexus-report-panel';
        panel.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;width:min(430px,calc(100vw - 32px));background:#1f1f1f;color:#f1f1f1;border:1px solid #e01e37;border-radius:12px;padding:14px;font:13px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.5);';
        const title = document.createElement('div');
        title.textContent = copied ? T.reportCopied : T.reportFailed;
        title.style.cssText = 'font-weight:700;margin-bottom:8px;line-height:1.35;';
        const area = document.createElement('textarea');
        area.value = report;
        area.readOnly = true;
        area.style.cssText = 'width:100%;height:120px;resize:vertical;background:#101010;color:#ddd;border:1px solid #333;border-radius:8px;padding:8px;font:11px/1.4 ui-monospace,monospace;box-sizing:border-box;';
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;';
        const base = 'flex:1 1 40%;text-align:center;text-decoration:none;padding:8px 10px;border-radius:8px;font:600 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;border:0;';
        const issue = document.createElement('a');
        issue.href = reportIssueUrl(report);
        issue.target = '_blank';
        issue.rel = 'noopener noreferrer';
        issue.textContent = T.openIssue;
        issue.style.cssText = base + 'background:#e01e37;color:#fff;';
        const feedback = document.createElement('a');
        feedback.href = REPORT_FEEDBACK_URL;
        feedback.target = '_blank';
        feedback.rel = 'noopener noreferrer';
        feedback.textContent = T.feedback;
        feedback.style.cssText = base + 'background:#3a3a3a;color:#fff;';
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = T.close;
        close.style.cssText = base + 'background:#2a2a2a;color:#ddd;';
        close.addEventListener('click', () => panel.remove());
        row.append(issue, feedback, close);
        panel.append(title, area, row);
        (document.body || document.documentElement).appendChild(panel);
        try { area.focus(); area.select(); } catch (e) {}
        setTimeout(() => { if (panel.isConnected) panel.remove(); }, 30000);
    }

    function copyAdReport() {
        const report = collectAdReport();
        adDebug.push('report', { source: 'collected', events: adDebug.events.length });
        let finished = false;
        const finish = copied => {
            if (finished) return;
            finished = true;
            adDebug.push('report', { source: copied ? 'copied' : 'manual' });
            showReportPanel(report, copied);
        };
        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                navigator.clipboard.writeText(report).then(
                    () => finish(true),
                    () => finish(copyTextFallback(report))
                );
                setTimeout(() => finish(copyTextFallback(report)), 1500);
                return;
            }
        } catch (e) {}
        finish(copyTextFallback(report));
    }

    const AD_KEYS = new Set([
        'adPlacements', 'adSlots', 'playerAds', 'adBreakHeartbeatParams',
        'adSignalsInfo', 'adSlotRenderer', 'adSlotAndLayoutMetadata',
        'promotedSparklesWebRenderer', 'promotedVideoRenderer',
        'compactPromotedVideoRenderer', 'compactPromotedItemRenderer',
        'displayAdRenderer', 'inlineAdLayoutRenderer', 'linkedInInstreamAdRenderer',
        'backgroundPromoRenderer', 'statementBannerRenderer',
        'brandVideoShelfRenderer', 'brandVideoSingletonRenderer',
        'merchandiseShelfRenderer', 'shoppingCarouselRenderer',
        'upsellDialogRenderer', 'enforcementMessageViewModel'
    ]);

    const AD_HINT = /"(?:adPlacements|adSlots|playerAds|adBreakHeartbeatParams|adSignalsInfo|promotedSparklesWebRenderer|promotedVideoRenderer|displayAdRenderer|adSlotRenderer|statementBannerRenderer|enforcementMessageViewModel)"/;
    const AD_ENDPOINT = /\/youtubei\/v1\/(?:player|next|browse|search|guide|get_watch|reel_watch_sequence)/;
    const NATIVE_JSON_PARSE = PAGE.JSON.parse;

    function pruneAds(node, depth = 0, removed) {
        if (!node || typeof node !== 'object' || depth > 40) return false;
        let changed = false;
        if (Array.isArray(node)) {
            for (let i = 0; i < node.length; i++) {
                if (pruneAds(node[i], depth + 1, removed)) changed = true;
            }
            return changed;
        }
        for (const key of Object.keys(node)) {
            if (AD_KEYS.has(key)) {
                try {
                    delete node[key];
                    changed = true;
                    if (removed) removed.push(key);
                } catch (e) {}
                continue;
            }
            if (pruneAds(node[key], depth + 1, removed)) changed = true;
        }
        return changed;
    }

    function installFetchAdFilter() {
        if (typeof PAGE.fetch !== 'function') return;
        const nativeFetch = PAGE.fetch;
        const filteredFetch = new Proxy(nativeFetch, {
            apply(target, thisArg, args) {
                const request = args[0];
                const url = typeof request === 'string' ? request
                    : (request && typeof request.url === 'string' ? request.url : '');
                const pending = Reflect.apply(target, thisArg, args);
                const endpoint = (url.match(AD_ENDPOINT) || [])[0];
                if (!endpoint || !config.adBlock) return pending;
                return pending.then(response => {
                    if (!response || !response.ok) return response;
                    const contentType = response.headers.get('content-type') || '';
                    if (!/json/i.test(contentType)) return response;
                    return response.clone().text().then(text => {
                        if (!AD_HINT.test(text)) return response;
                        const data = NATIVE_JSON_PARSE(text);
                        const removed = [];
                        if (!pruneAds(data, 0, removed)) return response;
                        adDebug.push('network', { source: endpoint, keys: removed });
                        const headers = new Headers(response.headers);
                        headers.delete('content-length');
                        return new Response(JSON.stringify(data), {
                            status: response.status,
                            statusText: response.statusText,
                            headers
                        });
                    }).catch(() => response);
                });
            }
        });
        try {
            PAGE.fetch = filteredFetch;
        } catch (e) {}
    }

    function installJsonAdFilter() {
        const filteredParse = new Proxy(NATIVE_JSON_PARSE, {
            apply(target, thisArg, args) {
                const result = Reflect.apply(target, thisArg, args);
                if (config.adBlock && typeof args[0] === 'string' && AD_HINT.test(args[0])) {
                    const removed = [];
                    if (pruneAds(result, 0, removed)) adDebug.push('json', { source: 'JSON.parse', keys: removed });
                }
                return result;
            }
        });
        try {
            PAGE.JSON.parse = filteredParse;
        } catch (e) {}
    }

    function trapInlineData(name) {
        let stored;
        try {
            Object.defineProperty(PAGE, name, {
                configurable: true,
                enumerable: true,
                get() { return stored; },
                set(value) {
                    if (value && typeof value === 'object') {
                        const removed = [];
                        if (pruneAds(value, 0, removed)) adDebug.push('inline', { source: name, keys: removed });
                    }
                    stored = value;
                }
            });
        } catch (e) {}
    }

    const AD_STYLE_ID = 'nexus-adblock-style';
    const AD_SELECTORS = [
        '#masthead-ad', '#player-ads', '#promotion-shelf', '#shopping-timely-shelf',
        '.video-ads', '.ytp-ad-module', '.ytp-ad-overlay-container',
        '.ytp-ad-progress', '.ytp-ad-text-overlay', '.ytp-suggested-action-badge',
        'ytd-ad-slot-renderer', 'ytd-display-ad-renderer',
        'ytd-promoted-sparkles-web-renderer', 'ytd-promoted-video-renderer',
        'ytd-compact-promoted-video-renderer', 'ytd-in-feed-ad-layout-renderer',
        'ytd-action-companion-ad-renderer', 'ytd-companion-slot-renderer',
        'ytd-banner-promo-renderer', 'ytd-statement-banner-renderer',
        'ytd-brand-video-shelf-renderer', 'ytd-brand-video-singleton-renderer',
        'ytd-video-masthead-ad-advertiser-info-renderer',
        'ytd-search-pyv-renderer', 'ytd-merch-shelf-renderer',
        'ad-slot-renderer',
        'ytd-rich-item-renderer:has(ytd-ad-slot-renderer)',
        'ytd-rich-item-renderer:has(ytd-in-feed-ad-layout-renderer)',
        'ytd-rich-item-renderer:has(ytd-promoted-sparkles-web-renderer)',
        'ytd-rich-item-renderer:has(ytd-promoted-video-renderer)',
        'ytd-rich-item-renderer:has(ytd-compact-promoted-video-renderer)',
        'ytd-rich-item-renderer:has(ytd-display-ad-renderer)',
        'ytd-rich-item-renderer:has(ytd-banner-promo-renderer)',
        'ytd-rich-item-renderer:has(ytd-statement-banner-renderer)',
        'ytd-rich-item-renderer:not(:has(a[href]))',
        'ytd-rich-section-renderer:has(ytd-ad-slot-renderer)',
        'ytd-rich-section-renderer:has(ytd-promoted-sparkles-web-renderer)',
        'ytd-rich-section-renderer:has(ytd-statement-banner-renderer)',
        'ytmusic-promoted-sparkles-web-renderer', 'ytmusic-display-ad-renderer',
        'ytmusic-ad-slot-renderer', 'ytm-promoted-sparkles-web-renderer',
        'ytm-companion-slot', 'ytm-companion-ad-renderer',
        'ytd-game-card-renderer'
    ];

    const AD_NODE_SELECTORS = [
        '#masthead-ad', '#player-ads', '#promotion-shelf', '#shopping-timely-shelf',
        'ytd-ad-slot-renderer', 'ytd-display-ad-renderer',
        'ytd-promoted-sparkles-web-renderer', 'ytd-promoted-video-renderer',
        'ytd-compact-promoted-video-renderer', 'ytd-in-feed-ad-layout-renderer',
        'ytd-action-companion-ad-renderer', 'ytd-companion-slot-renderer',
        'ytd-banner-promo-renderer', 'ytd-statement-banner-renderer',
        'ytd-brand-video-shelf-renderer', 'ytd-brand-video-singleton-renderer',
        'ytd-video-masthead-ad-advertiser-info-renderer',
        'ytd-search-pyv-renderer', 'ytd-merch-shelf-renderer',
        'ad-slot-renderer',
        'ytmusic-promoted-sparkles-web-renderer', 'ytmusic-display-ad-renderer',
        'ytmusic-ad-slot-renderer', 'ytm-promoted-sparkles-web-renderer',
        'ytm-companion-slot', 'ytm-companion-ad-renderer'
    ];
    const adWrappers = new WeakSet();
    const emptySince = new WeakMap();
    const EMPTY_CARD_GRACE = 700;

    function wrapperHasContent(wrapper) {
        if ((wrapper.innerText || '').trim()) return true;
        return !!wrapper.querySelector('a[href], img, video, h3');
    }

    function installAdStyles() {
        if (!config.adBlock) return;
        if (!document.documentElement) {
            setTimeout(installAdStyles, 20);
            return;
        }
        if (document.getElementById(AD_STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = AD_STYLE_ID;
        style.textContent = `${AD_SELECTORS.join(',\n')} {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }`;
        (document.head || document.documentElement).appendChild(style);
    }

    const COMPLIANCE_TEXT = /sign in to confirm|not a bot|captcha|verify (?:your|it'?s)|doğrula|robot değil|giriş yap/i;
    const AD_ENFORCEMENT_TEXT = /ad ?block(?:er|ers|ing)?|blocking ads|reklam engelleyici|bloqueador(?:es)? de (?:anuncios|publicidad)|werbeblocker|bloqueur de publicit|блокировщик рекламы|blocco (?:degli )?annunci/i;

    function readDeepText(node) {
        if (!node) return '';
        let text = node.textContent || '';
        if (node.shadowRoot) text += ' ' + (node.shadowRoot.textContent || '');
        return text;
    }

    function removeEnforcementDialogs() {
        if (!config.adBlock) return;
        document.querySelectorAll('ytd-enforcement-message-view-model').forEach(view => {
            if (!view.isConnected) return;
            const dialog = view.closest('tp-yt-paper-dialog') || view;
            const text = readDeepText(view) + ' ' + readDeepText(dialog);
            const adWarning = AD_ENFORCEMENT_TEXT.test(text);
            if (!adWarning && COMPLIANCE_TEXT.test(text)) return;
            dialog.remove();
            document.querySelectorAll('tp-yt-iron-overlay-backdrop').forEach(backdrop => backdrop.remove());
            document.documentElement.style.removeProperty('overflow');
            document.querySelectorAll('#movie_player').forEach(player => {
                if (typeof player.playVideo === 'function') {
                    try { player.playVideo(); } catch (e) {}
                }
            });
            adDebug.push('enforcement', { source: adWarning ? 'adblock-warning-removed' : 'dialog-removed' });
        });
    }

    function removeGamingSection() {
        if (!config.gameBlock) return;
        document.querySelectorAll('ytd-rich-section-renderer').forEach(section => {
            const hasGameCard = section.querySelector('ytd-game-card-renderer');
            const text = section.innerText || '';
            const gamingPattern = /hazır oyunlar|playables|quick games|juegos rápidos|spielbare spiele|jeux instantanés|мини-игры|jogos rápidos|giochi rapidi/i;
            if (hasGameCard || gamingPattern.test(text)) {
                section.remove();
                adDebug.push('gaming', { source: 'section-removed' });
            }
        });
        document.querySelectorAll('ytd-game-card-renderer').forEach(card => {
            const section = card.closest('ytd-rich-section-renderer');
            if (section) section.remove();
            else card.remove();
        });
    }

    function removeAdNodes() {
        if (!config.adBlock) return;
        document.querySelectorAll(AD_NODE_SELECTORS.join(',')).forEach(node => {
            if (!node.isConnected) return;
            const wrapper = node.closest('ytd-rich-item-renderer, ytd-rich-section-renderer');
            if (wrapper) adWrappers.add(wrapper);
            const source = node.tagName.toLowerCase();
            node.remove();
            adDebug.push('cosmetic', { source });
        });
        document.querySelectorAll('ytd-rich-item-renderer, ytd-rich-section-renderer').forEach(wrapper => {
            if (!wrapper.isConnected || !adWrappers.has(wrapper)) return;
            if (wrapperHasContent(wrapper)) return;
            const source = wrapper.tagName.toLowerCase();
            wrapper.remove();
            adDebug.push('empty-wrapper', { source });
        });
    }

    function removeEmptyCards() {
        if (!config.adBlock || document.hidden) return;
        const now = Date.now();
        document.querySelectorAll('ytd-rich-item-renderer, ytd-rich-section-renderer').forEach(wrapper => {
            if (!wrapper.isConnected) return;
            if (wrapperHasContent(wrapper)) {
                emptySince.delete(wrapper);
                return;
            }
            const since = emptySince.get(wrapper);
            if (!since) {
                emptySince.set(wrapper, now);
                return;
            }
            if (now - since < EMPTY_CARD_GRACE) return;
            const source = wrapper.tagName.toLowerCase();
            wrapper.remove();
            adDebug.push('empty-card', { source });
        });
    }

    let adCleanupScheduled = false;
    function scheduleAdCleanup() {
        if (adCleanupScheduled) return;
        adCleanupScheduled = true;
        requestAnimationFrame(() => {
            adCleanupScheduled = false;
            removeAdNodes();
            removeEmptyCards();
            removeEnforcementDialogs();
            removeGamingSection();
            refreshTouchBar();
        });
    }

    function startVideoAdGuard() {
        let weMuted = false;
        let wasAd = false;
        let adLogged = false;
        let lastSkip = null;

        setInterval(() => {
            if (!config.adBlock || document.hidden) return;
            const player = document.getElementById('movie_player');
            if (!player) return;
            const isAd = player.classList.contains('ad-showing');
            const video = player.querySelector('video');

            if (isAd) {
                if (!adLogged) {
                    adDebug.push('player-ad', { source: 'ad-showing' });
                    adLogged = true;
                }
                if (video) {
                    try {
                        if (video.playbackRate < 16) video.playbackRate = 16;
                        if (!video.muted) {
                            video.muted = true;
                            weMuted = true;
                            adDebug.push('player-ad', { source: 'muted' });
                        }
                    } catch (e) {}
                }
                const skip = player.querySelector(
                    '.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button'
                );
                if (skip && skip !== lastSkip) {
                    skip.click();
                    lastSkip = skip;
                    adDebug.push('player-ad', { source: 'skip-click' });
                }
            } else if (wasAd) {
                if (weMuted && video) {
                    try { video.muted = false; } catch (e) {}
                }
                weMuted = false;
                lastSkip = null;
                adLogged = false;
            }
            wasAd = isAd;
        }, 300);
    }

    function startSsapSkip() {
        setInterval(() => {
            if (!config.adBlock || document.hidden) return;
            const player = document.getElementById('movie_player');
            if (!player || typeof player.getStatsForNerds !== 'function') return;
            try {
                const info = (player.getStatsForNerds() || {}).debug_info || '';
                if (!/^SSAP, ?AD/.test(info)) return;
                const progress = player.getProgressState && player.getProgressState();
                if (progress && progress.duration > 0 &&
                    (progress.loaded < progress.duration || progress.duration - progress.current > 1)) {
                    if (player.seekTo) {
                        player.seekTo(progress.duration);
                        adDebug.push('ssap', { source: 'seek-to-end' });
                    }
                }
            } catch (e) {}
        }, 1000);
    }

    function startAdObserver() {
        const root = document.documentElement;
        if (!root) {
            setTimeout(startAdObserver, 20);
            return;
        }
        new MutationObserver(scheduleAdCleanup).observe(root, {
            childList: true,
            subtree: true
        });
    }

    function installAdBlockEngine() {
        try { installAdStyles(); } catch (e) {}
        try { installFetchAdFilter(); } catch (e) {}
        try { installJsonAdFilter(); } catch (e) {}
        trapInlineData('ytInitialPlayerResponse');
        trapInlineData('ytInitialData');
        startAdObserver();
        document.addEventListener('yt-navigate-finish', scheduleAdCleanup);
        document.addEventListener('yt-page-data-updated', scheduleAdCleanup);
        startVideoAdGuard();
        startSsapSkip();
        setInterval(removeEmptyCards, 1000);
        scheduleAdCleanup();
        adDebug.push('engine-ready', { source: location.hostname });
    }

    const SHORTCUT_ACTIONS = [
        { id: 'seekBack10', label: 'shortcutSeekBack10', def: 'Alt+ArrowLeft', repeat: true },
        { id: 'seekForward10', label: 'shortcutSeekForward10', def: 'Alt+ArrowRight', repeat: true },
        { id: 'seekBack30', label: 'shortcutSeekBack30', def: 'Alt+Shift+ArrowLeft', repeat: true },
        { id: 'seekForward30', label: 'shortcutSeekForward30', def: 'Alt+Shift+ArrowRight', repeat: true },
        { id: 'speedUp', label: 'shortcutSpeedUp', def: 'Alt+ArrowUp', repeat: true },
        { id: 'speedDown', label: 'shortcutSpeedDown', def: 'Alt+ArrowDown', repeat: true },
        { id: 'speedReset', label: 'shortcutSpeedReset', def: 'Alt+0', repeat: false },
        { id: 'cinemaMode', label: 'shortcutCinemaMode', def: 'Alt+M', repeat: false },
        { id: 'loopVideo', label: 'shortcutLoopVideo', def: 'Alt+L', repeat: false },
        { id: 'pip', label: 'shortcutPip', def: 'Alt+P', repeat: false },
        { id: 'screenshot', label: 'shortcutScreenshot', def: 'Alt+S', repeat: false },
        { id: 'copyLink', label: 'shortcutCopyLink', def: 'Alt+C', repeat: false },
        { id: 'addBookmark', label: 'shortcutAddBookmark', def: 'Alt+B', repeat: false },
        { id: 'prevBookmark', label: 'shortcutPrevBookmark', def: 'Alt+Shift+P', repeat: false },
        { id: 'nextBookmark', label: 'shortcutNextBookmark', def: 'Alt+Shift+B', repeat: false },
        { id: 'openBookmarks', label: 'shortcutOpenBookmarks', def: 'Alt+O', repeat: false },
        { id: 'openShortcuts', label: 'shortcutOpenShortcuts', def: 'Alt+H', repeat: false }
    ];
    const SHORTCUT_DEFAULTS = {};
    SHORTCUT_ACTIONS.forEach(item => { SHORTCUT_DEFAULTS[item.id] = item.def; });
    const MODIFIER_KEYS = new Set(['Control', 'Alt', 'Shift', 'Meta']);
    const RATE_STEP = 0.25;
    const RATE_MIN = 0.25;
    const RATE_MAX = 4;
    let rememberSpeed = !!readOption('nx.rememberSpeed', false);
    let savedSpeed = Number(readOption('nx.speed', 1)) || 1;
    let shortcutPanelOpen = false;
    let shortcutDraft = null;
    let recordingAction = null;
    let osdTimer = null;
    let shortcuts = loadShortcuts();

    function loadShortcuts() {
        const stored = readOption('nx.shortcuts', null);
        const map = Object.assign({}, SHORTCUT_DEFAULTS);
        if (stored && typeof stored === 'object') {
            SHORTCUT_ACTIONS.forEach(item => {
                if (typeof stored[item.id] === 'string') map[item.id] = stored[item.id];
            });
        }
        return map;
    }

    function saveShortcuts() {
        writeOption('nx.shortcuts', Object.assign({}, shortcuts));
    }

    function keyNameFromEvent(event) {
        const code = event.code || '';
        if (/^Key[A-Z]$/.test(code)) return code.slice(3);
        if (/^Digit[0-9]$/.test(code)) return code.slice(5);
        if (/^Numpad[0-9]$/.test(code)) return code;
        const key = event.key || '';
        if (key.length === 1) return key.toUpperCase();
        return key;
    }

    function comboFromEvent(event) {
        const key = keyNameFromEvent(event);
        if (!key || MODIFIER_KEYS.has(key) || MODIFIER_KEYS.has(event.key)) return '';
        const parts = [];
        if (event.ctrlKey) parts.push('Ctrl');
        if (event.altKey) parts.push('Alt');
        if (event.shiftKey) parts.push('Shift');
        if (event.metaKey) parts.push('Meta');
        if (!parts.length) return '';
        parts.push(key);
        return parts.join('+');
    }

    function isTypingTarget(target) {
        if (!target || target.nodeType !== 1) return false;
        if (target.isContentEditable) return true;
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
        try {
            return !!target.closest('[contenteditable="true"], [contenteditable=""]');
        } catch (e) {
            return false;
        }
    }

    function findShortcutAction(combo) {
        for (const item of SHORTCUT_ACTIONS) {
            if (shortcuts[item.id] && shortcuts[item.id] === combo) return item;
        }
        return null;
    }

    function getActiveVideo() {
        const primary = document.querySelector('#movie_player video, ytmusic-player video, .html5-video-player video');
        if (primary) return primary;
        const videos = Array.prototype.slice.call(document.querySelectorAll('video'));
        for (const video of videos) {
            try {
                const rect = video.getBoundingClientRect();
                if (rect.width > 60 && rect.height > 40 && video.duration > 0) return video;
            } catch (e) {}
        }
        return videos.length ? videos[0] : null;
    }

    function showOsd(text) {
        if (!text || !document.body) return;
        const host = document.fullscreenElement || document.body;
        let osd = document.getElementById('nexus-osd');
        if (!osd || !osd.isConnected || osd.parentElement !== host) {
            if (osd) osd.remove();
            osd = document.createElement('div');
            osd.id = 'nexus-osd';
            osd.style.cssText = 'position:fixed;z-index:2147483647;padding:8px 14px;border-radius:12px;background:rgba(0,0,0,.82);color:#fff;font:600 13px/1.25 system-ui,-apple-system,sans-serif;text-align:right;overflow-wrap:anywhere;box-sizing:border-box;pointer-events:none;opacity:0;transition:opacity .18s ease;';
            host.appendChild(osd);
        }
        osd.textContent = text;
        const video = getActiveVideo();
        let rect = null;
        if (document.fullscreenElement) rect = document.fullscreenElement.getBoundingClientRect();
        else if (video) rect = video.getBoundingClientRect();
        const viewW = window.innerWidth || 0;
        const viewH = window.innerHeight || 0;
        if (!rect || rect.width < 40 || rect.height < 40) {
            rect = { top: 0, left: 0, right: viewW, bottom: viewH, width: viewW, height: viewH };
        }
        const pad = 12;
        const rightGap = Math.max(pad, Math.round(viewW - rect.right) + pad);
        const maxW = Math.min(rect.width - pad * 2, viewW - rightGap - pad);
        osd.style.top = Math.max(pad, Math.round(rect.top) + pad) + 'px';
        osd.style.right = rightGap + 'px';
        osd.style.left = 'auto';
        osd.style.maxWidth = Math.max(120, maxW) + 'px';
        osd.style.opacity = '1';
        clearTimeout(osdTimer);
        osdTimer = setTimeout(() => { if (osd.isConnected) osd.style.opacity = '0'; }, 1100);
    }

    function formatRate(rate) {
        return (Math.round(rate * 100) / 100) + '×';
    }

    function setPlaybackRate(video, rate) {
        const clamped = Math.min(RATE_MAX, Math.max(RATE_MIN, Math.round(rate / RATE_STEP) * RATE_STEP));
        const player = document.getElementById('movie_player');
        if (player && typeof player.setPlaybackRate === 'function') {
            try { player.setPlaybackRate(clamped); } catch (e) {}
        }
        try { video.playbackRate = clamped; } catch (e) {}
        if (rememberSpeed) {
            savedSpeed = clamped;
            writeOption('nx.speed', clamped);
        }
        return clamped;
    }

    function reapplySavedSpeed() {
        if (!rememberSpeed) return;
        const player = document.getElementById('movie_player');
        if (player && player.classList.contains('ad-showing')) return;
        const video = getActiveVideo();
        if (!video || !video.duration) return;
        if (Math.abs((video.playbackRate || 1) - savedSpeed) > 0.001) setPlaybackRate(video, savedSpeed);
    }

    const CINEMA_STYLE_ID = 'nexus-cinema-style';
    let cinemaEnabled = false;

    function cinemaCss() {
        return `
html.nx-cinema, html.nx-cinema body { overflow: hidden !important; background: #000 !important; }
html.nx-cinema ytd-masthead, html.nx-cinema #masthead-container, html.nx-cinema #guide,
html.nx-cinema ytd-mini-guide-renderer, html.nx-cinema ytd-guide-renderer, html.nx-cinema tp-yt-app-drawer,
html.nx-cinema #secondary, html.nx-cinema #below, html.nx-cinema ytd-comments, html.nx-cinema ytd-watch-metadata,
html.nx-cinema #chat, html.nx-cinema #chat-container,
html.nx-cinema ytmusic-nav-bar, html.nx-cinema ytmusic-guide-renderer, html.nx-cinema ytmusic-tabs, html.nx-cinema #nav-bar-background {
    display: none !important;
}
html.nx-cinema .nx-cinema-root {
    transform: none !important;
    filter: none !important;
    perspective: none !important;
    contain: none !important;
    backdrop-filter: none !important;
    will-change: auto !important;
    z-index: auto !important;
}
html.nx-cinema .nx-cinema-target {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    z-index: 2147483000 !important;
    background: #000 !important;
}
html.nx-cinema .nx-cinema-target .html5-video-container {
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
}
html.nx-cinema .nx-cinema-target video,
html.nx-cinema video.nx-cinema-target {
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
    object-fit: contain !important;
    transform: none !important;
}
`;
    }

    function resizeCinema() {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }

    function cinemaTarget() {
        return document.getElementById('movie_player') || document.querySelector('ytmusic-player') || getActiveVideo();
    }

    function setCinema(on) {
        cinemaEnabled = !!on;
        document.querySelectorAll('.nx-cinema-target').forEach(el => el.classList.remove('nx-cinema-target'));
        document.querySelectorAll('.nx-cinema-root').forEach(el => el.classList.remove('nx-cinema-root'));
        let style = document.getElementById(CINEMA_STYLE_ID);
        if (cinemaEnabled) {
            const target = cinemaTarget();
            if (!target) {
                cinemaEnabled = false;
                return;
            }
            target.classList.add('nx-cinema-target');
            let parent = target.parentElement;
            while (parent && parent !== document.body && parent !== document.documentElement) {
                parent.classList.add('nx-cinema-root');
                parent = parent.parentElement;
            }
            if (!style) {
                style = document.createElement('style');
                style.id = CINEMA_STYLE_ID;
                style.textContent = cinemaCss();
                (document.head || document.documentElement).appendChild(style);
            }
            document.documentElement.classList.add('nx-cinema');
            resizeCinema();
            showOsd(T.shortcutCinemaMode + ': ' + T.on);
        } else {
            if (style) style.remove();
            document.documentElement.classList.remove('nx-cinema');
            resizeCinema();
            showOsd(T.shortcutCinemaMode + ': ' + T.off);
        }
    }

    function toggleCinema() {
        setCinema(!cinemaEnabled);
    }

    function toggleLoop(video) {
        video.loop = !video.loop;
        showOsd(T.shortcutLoopVideo + ': ' + (video.loop ? T.on : T.off));
    }

    function togglePip(video) {
        if (document.pictureInPictureElement) {
            document.exitPictureInPicture().then(
                () => showOsd(T.shortcutPip + ': ' + T.off),
                () => {}
            ).catch(() => {});
            return;
        }
        const player = document.getElementById('movie_player');
        const adShowing = !!(player && player.classList.contains('ad-showing'));
        const ready = video && video.isConnected && video.readyState >= 2 &&
            video.videoWidth > 0 && video.videoHeight > 0 && !video.ended;
        if (!document.pictureInPictureEnabled || typeof video.requestPictureInPicture !== 'function' ||
            video.disablePictureInPicture || adShowing || !ready) {
            showOsd(T.pipFailed);
            return;
        }
        video.requestPictureInPicture().then(
            () => showOsd(T.shortcutPip + ': ' + T.on),
            () => showOsd(T.pipFailed)
        ).catch(() => {});
    }

    function exitPipIfActive() {
        if (!document.pictureInPictureElement) return;
        try {
            const result = document.exitPictureInPicture();
            if (result && typeof result.catch === 'function') result.catch(() => {});
        } catch (e) {}
    }

    function captureFrame(video) {
        if (!video.videoWidth || !video.videoHeight) {
            showOsd(T.frameFailed);
            return;
        }
        let canvas;
        try {
            canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('no-context');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        } catch (e) {
            showOsd(T.frameFailed);
            return;
        }
        const saveFile = blob => {
            try {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'nexus-frame-' + new Date().toISOString().replace(/[:.]/g, '-') + '.png';
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 10000);
                showOsd(T.frameSaved);
            } catch (e) {
                showOsd(T.frameFailed);
            }
        };
        const deliver = blob => {
            if (typeof ClipboardItem === 'function' && navigator.clipboard && typeof navigator.clipboard.write === 'function') {
                try {
                    navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(
                        () => showOsd(T.frameCopied),
                        () => saveFile(blob)
                    );
                    return;
                } catch (e) {}
            }
            saveFile(blob);
        };
        try {
            canvas.toBlob(blob => {
                if (blob) deliver(blob);
                else showOsd(T.frameFailed);
            }, 'image/png');
        } catch (e) {
            showOsd(T.frameFailed);
        }
    }

    const BOOKMARKS_KEY = 'nx.bookmarks';
    let bookmarks = loadBookmarks();
    let bookmarkPanelOpen = false;

    function loadBookmarks() {
        const stored = readOption(BOOKMARKS_KEY, null);
        const out = {};
        if (!stored || typeof stored !== 'object') return out;
        Object.keys(stored).forEach(id => {
            const raw = stored[id];
            if (!Array.isArray(raw)) return;
            const list = [];
            raw.forEach(item => {
                if (typeof item === 'number' && Number.isFinite(item)) {
                    list.push({ t: Math.max(0, Math.round(item)), name: '' });
                } else if (item && typeof item === 'object' && Number.isFinite(Number(item.t))) {
                    list.push({
                        t: Math.max(0, Math.round(Number(item.t))),
                        name: typeof item.name === 'string' ? item.name.slice(0, 80) : ''
                    });
                }
            });
            list.sort((a, b) => a.t - b.t);
            if (list.length) out[id] = list.slice(-50);
        });
        return out;
    }

    function saveBookmarks() {
        writeOption(BOOKMARKS_KEY, bookmarks);
    }

    function currentVideoId() {
        try {
            const url = new URL(location.href);
            const v = url.searchParams.get('v');
            if (v) return v;
            const shorts = location.pathname.match(/^\/shorts\/([^/?#]+)/);
            if (shorts) return shorts[1];
            return '';
        } catch (e) {
            return '';
        }
    }

    function currentBookmarks() {
        const id = currentVideoId();
        if (!id) return [];
        const list = bookmarks[id];
        return Array.isArray(list) ? list : [];
    }

    function formatTime(seconds) {
        const total = Math.max(0, Math.floor(seconds || 0));
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        const ss = String(s).padStart(2, '0');
        if (h) return h + ':' + String(m).padStart(2, '0') + ':' + ss;
        return m + ':' + ss;
    }

    function bookmarkLabel(item) {
        return formatTime(item.t) + (item.name ? ' · ' + item.name : '');
    }

    function renameBookmarkAt(seconds, name) {
        const id = currentVideoId();
        const list = currentBookmarks().slice();
        const item = list.find(b => b.t === seconds);
        if (!item) return;
        item.name = String(name || '').trim().slice(0, 80);
        bookmarks[id] = list;
        saveBookmarks();
    }

    function removeBookmarkAt(seconds) {
        const id = currentVideoId();
        const list = currentBookmarks().slice();
        const index = list.findIndex(b => b.t === seconds);
        if (index < 0) return;
        list.splice(index, 1);
        if (list.length) bookmarks[id] = list;
        else delete bookmarks[id];
        saveBookmarks();
    }

    function toggleBookmarkAt(video) {
        const id = currentVideoId();
        if (!id) return { added: false, t: 0 };
        const t = Math.round(video.currentTime || 0);
        let list = currentBookmarks().slice();
        const index = list.findIndex(b => Math.abs(b.t - t) <= 2);
        let added = false;
        if (index >= 0) {
            list.splice(index, 1);
            if (list.length) bookmarks[id] = list;
            else delete bookmarks[id];
            saveBookmarks();
            showOsd(T.bookmarkRemoved + ' ' + formatTime(t));
        } else {
            list.push({ t, name: '' });
            list.sort((a, b) => a.t - b.t);
            if (list.length > 50) list = list.slice(-50);
            bookmarks[id] = list;
            saveBookmarks();
            added = true;
            showOsd(T.bookmarkAdded + ' ' + formatTime(t));
        }
        if (bookmarkPanelOpen) renderBookmarksPanel();
        return { added, t };
    }

    function jumpToBookmark(video, direction) {
        const list = currentBookmarks();
        if (!list.length) {
            showOsd(T.noBookmarks);
            return;
        }
        const now = video.currentTime || 0;
        let target;
        if (direction < 0) {
            const prev = list.slice().reverse().find(b => b.t < now - 1.5);
            target = prev !== undefined ? prev : list[list.length - 1];
        } else {
            const next = list.find(b => b.t > now + 1.5);
            target = next !== undefined ? next : list[0];
        }
        video.currentTime = Math.min(video.duration || target.t, target.t);
        showOsd(T.bookmarks + ' ' + bookmarkLabel(target));
    }

    function copyCurrentLink(video) {
        const seconds = Math.max(0, Math.floor(video.currentTime || 0));
        const id = currentVideoId();
        let link;
        if (/^\/shorts\//.test(location.pathname) && id) {
            link = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id) + '&t=' + seconds;
        } else {
            try {
                const url = new URL(location.href);
                url.searchParams.set('t', String(seconds));
                link = url.toString();
            } catch (e) {
                link = location.href;
            }
        }
        const done = ok => showOsd(ok ? T.linkCopied : T.linkFailed);
        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                navigator.clipboard.writeText(link).then(() => done(true), () => done(copyTextFallback(link)));
                return;
            }
        } catch (e) {}
        done(copyTextFallback(link));
    }

    function toggleBookmarksPanel() {
        if (bookmarkPanelOpen) {
            const open = document.getElementById('nexus-bookmarks-panel');
            if (open) open.remove();
            bookmarkPanelOpen = false;
            return;
        }
        bookmarkPanelOpen = true;
        renderBookmarksPanel();
    }

    function renderBookmarksPanel() {
        if (!bookmarkPanelOpen) return;
        if (!document.body) {
            setTimeout(renderBookmarksPanel, 50);
            return;
        }
        const previous = document.getElementById('nexus-bookmarks-panel');
        if (previous) previous.remove();
        const panel = document.createElement('div');
        panel.id = 'nexus-bookmarks-panel';
        panel.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2147483647;width:min(380px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow:auto;background:#1f1f1f;color:#f1f1f1;border:1px solid #e01e37;border-radius:12px;padding:16px;font:13px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 16px 48px rgba(0,0,0,.6);';
        const title = document.createElement('div');
        title.textContent = T.bookmarks;
        title.style.cssText = 'font-weight:700;font-size:15px;margin-bottom:8px;';
        panel.appendChild(title);
        const list = currentBookmarks();
        if (!list.length) {
            const empty = document.createElement('div');
            empty.textContent = T.noBookmarks;
            empty.style.cssText = 'color:#aaa;font-size:12px;padding:6px 0;';
            panel.appendChild(empty);
        }
        list.forEach(item => {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid #2d2d2d;';
            const seconds = item.t;
            const jump = document.createElement('button');
            jump.type = 'button';
            jump.textContent = formatTime(seconds);
            jump.title = bookmarkLabel(item);
            jump.style.cssText = 'flex:0 0 auto;padding:5px 10px;border-radius:7px;border:1px solid #3a3a3a;background:#141414;color:#fff;font:600 12px/1.2 ui-monospace,monospace;cursor:pointer;';
            jump.addEventListener('click', () => {
                const video = getActiveVideo();
                if (!video) return;
                video.currentTime = Math.min(video.duration || seconds, seconds);
                showOsd(T.bookmarks + ' ' + bookmarkLabel(item));
            });
            const nameInput = document.createElement('input');
            nameInput.type = 'text';
            nameInput.value = item.name || '';
            nameInput.placeholder = T.bookmarkName;
            nameInput.maxLength = 80;
            nameInput.dataset.time = String(seconds);
            nameInput.style.cssText = 'flex:1;min-width:0;padding:5px 8px;border-radius:7px;border:1px solid #3a3a3a;background:#141414;color:#fff;font:12px/1.2 system-ui,-apple-system,sans-serif;';
            nameInput.addEventListener('change', () => {
                renameBookmarkAt(seconds, nameInput.value);
                jump.title = bookmarkLabel({ t: seconds, name: nameInput.value.trim() });
            });
            nameInput.addEventListener('keydown', event => {
                if (event.key === 'Enter') nameInput.blur();
            });
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.textContent = '×';
            remove.style.cssText = 'width:32px;padding:5px 0;border-radius:7px;border:1px solid #3a3a3a;background:#2a2a2a;color:#ddd;font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;';
            remove.addEventListener('click', () => {
                removeBookmarkAt(seconds);
                renderBookmarksPanel();
            });
            row.append(jump, nameInput, remove);
            panel.appendChild(row);
        });
        const footer = document.createElement('div');
        footer.style.cssText = 'display:flex;gap:8px;margin-top:12px;';
        const base = 'flex:1;text-align:center;padding:8px 10px;border-radius:8px;font:600 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;border:0;';
        const add = document.createElement('button');
        add.type = 'button';
        add.textContent = T.shortcutAddBookmark;
        add.style.cssText = base + 'background:#e01e37;color:#fff;';
        add.addEventListener('click', () => {
            const video = getActiveVideo();
            if (!video || !currentVideoId()) return;
            const result = toggleBookmarkAt(video);
            renderBookmarksPanel();
            if (result && result.added) {
                const input = panel.querySelector('input[data-time="' + result.t + '"]');
                if (input) input.focus();
            }
        });
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = T.close;
        close.style.cssText = base + 'background:#2a2a2a;color:#ddd;';
        close.addEventListener('click', () => {
            bookmarkPanelOpen = false;
            panel.remove();
        });
        footer.append(add, close);
        panel.appendChild(footer);
        document.body.appendChild(panel);
    }

    function executeShortcut(action) {
        const id = action.id;
        if (id === 'openShortcuts') {
            toggleShortcutPanel();
            return true;
        }
        if (id === 'openBookmarks') {
            toggleBookmarksPanel();
            return true;
        }
        const video = getActiveVideo();
        if (!video) return false;
        if ((id === 'addBookmark' || id === 'nextBookmark' || id === 'prevBookmark') && !currentVideoId()) return false;
        switch (id) {
            case 'seekBack10':
                video.currentTime = Math.max(0, video.currentTime - 10);
                showOsd('-10s');
                break;
            case 'seekForward10':
                video.currentTime = Math.min(video.duration || video.currentTime + 10, video.currentTime + 10);
                showOsd('+10s');
                break;
            case 'seekBack30':
                video.currentTime = Math.max(0, video.currentTime - 30);
                showOsd('-30s');
                break;
            case 'seekForward30':
                video.currentTime = Math.min(video.duration || video.currentTime + 30, video.currentTime + 30);
                showOsd('+30s');
                break;
            case 'speedUp':
                showOsd(formatRate(setPlaybackRate(video, (video.playbackRate || 1) + RATE_STEP)));
                break;
            case 'speedDown':
                showOsd(formatRate(setPlaybackRate(video, (video.playbackRate || 1) - RATE_STEP)));
                break;
            case 'speedReset':
                showOsd(formatRate(setPlaybackRate(video, 1)));
                break;
            case 'cinemaMode':
                toggleCinema();
                break;
            case 'loopVideo':
                toggleLoop(video);
                break;
            case 'pip':
                togglePip(video);
                break;
            case 'screenshot':
                captureFrame(video);
                break;
            case 'copyLink':
                copyCurrentLink(video);
                break;
            case 'addBookmark':
                toggleBookmarkAt(video);
                break;
            case 'prevBookmark':
                jumpToBookmark(video, -1);
                break;
            case 'nextBookmark':
                jumpToBookmark(video, 1);
                break;
        }
        return true;
    }

    function handleShortcutKeydown(event) {
        if (recordingAction) {
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
                recordingAction = null;
                renderShortcutPanel();
                return;
            }
            if (MODIFIER_KEYS.has(event.key)) return;
            const recorded = comboFromEvent(event);
            if (!recorded) return;
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            applyShortcutBinding(recordingAction, recorded);
            recordingAction = null;
            renderShortcutPanel();
            return;
        }
        if (event.key === 'Escape') {
            const openBookmarks = document.getElementById('nexus-bookmarks-panel');
            if (openBookmarks) {
                openBookmarks.remove();
                bookmarkPanelOpen = false;
                return;
            }
        }
        if (isTypingTarget(event.target)) return;
        const combo = comboFromEvent(event);
        const action = combo ? findShortcutAction(combo) : null;
        if (shortcutPanelOpen) {
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
                closeShortcutPanel(false);
            } else if (action && action.id === 'openShortcuts') {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
                closeShortcutPanel(true);
            }
            return;
        }
        if (!combo || !action) return;
        if (event.repeat && !action.repeat) {
            event.preventDefault();
            return;
        }
        if (action.id === 'openShortcuts') {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            toggleShortcutPanel();
            return;
        }
        if (action.id === 'openBookmarks') {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            toggleBookmarksPanel();
            return;
        }
        if (!getActiveVideo()) return;
        const handled = executeShortcut(action);
        if (handled !== false) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
        }
    }

    function handleShortcutKeyup(event) {
        if (recordingAction || shortcutPanelOpen) return;
        if (isTypingTarget(event.target)) return;
        const combo = comboFromEvent(event);
        if (!combo) return;
        const action = findShortcutAction(combo);
        if (!action || action.id === 'openShortcuts' || action.id === 'openBookmarks') return;
        if (!getActiveVideo()) return;
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
    }

    function applyShortcutBinding(actionId, combo) {
        if (!shortcutDraft) shortcutDraft = Object.assign({}, shortcuts);
        SHORTCUT_ACTIONS.forEach(item => {
            if (item.id !== actionId && shortcutDraft[item.id] === combo) shortcutDraft[item.id] = '';
        });
        shortcutDraft[actionId] = combo;
    }

    function closeShortcutPanel(keepChanges) {
        const existing = document.getElementById('nexus-shortcuts-panel');
        if (existing) existing.remove();
        if (keepChanges && shortcutDraft) {
            shortcuts = Object.assign({}, shortcutDraft);
            saveShortcuts();
        }
        shortcutDraft = null;
        shortcutPanelOpen = false;
        recordingAction = null;
    }

    function toggleShortcutPanel() {
        const existing = document.getElementById('nexus-shortcuts-panel');
        if (existing) {
            closeShortcutPanel(true);
            return;
        }
        shortcutPanelOpen = true;
        recordingAction = null;
        shortcutDraft = Object.assign({}, shortcuts);
        renderShortcutPanel();
    }

    function renderShortcutPanel() {
        if (!shortcutPanelOpen || !document.body) return;
        const previous = document.getElementById('nexus-shortcuts-panel');
        if (previous) previous.remove();
        const panel = document.createElement('div');
        panel.id = 'nexus-shortcuts-panel';
        panel.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2147483647;width:min(480px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow:auto;background:#1f1f1f;color:#f1f1f1;border:1px solid #e01e37;border-radius:12px;padding:16px;font:13px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 16px 48px rgba(0,0,0,.6);';
        const title = document.createElement('div');
        title.textContent = T.shortcuts;
        title.style.cssText = 'font-weight:700;font-size:15px;margin-bottom:4px;';
        const hint = document.createElement('div');
        hint.textContent = T.shortcutsHint;
        hint.style.cssText = 'color:#aaa;font-size:12px;margin-bottom:8px;';
        panel.append(title, hint);
        const view = shortcutDraft || shortcuts;
        SHORTCUT_ACTIONS.forEach(item => {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:5px 0;border-top:1px solid #2d2d2d;';
            const label = document.createElement('span');
            label.textContent = T[item.label];
            label.style.cssText = 'flex:1;min-width:0;';
            const button = document.createElement('button');
            button.type = 'button';
            const recording = recordingAction === item.id;
            button.textContent = recording ? T.pressKeys : (view[item.id] || '—');
            button.style.cssText = 'min-width:158px;padding:5px 10px;border-radius:7px;border:1px solid ' + (recording ? '#e01e37' : '#3a3a3a') + ';background:' + (recording ? '#3a1118' : '#141414') + ';color:#fff;font:600 12px/1.2 ui-monospace,monospace;cursor:pointer;';
            button.addEventListener('click', () => {
                recordingAction = recordingAction === item.id ? null : item.id;
                renderShortcutPanel();
            });
            row.append(label, button);
            panel.appendChild(row);
        });
        const rememberRow = document.createElement('label');
        rememberRow.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid #2d2d2d;cursor:pointer;';
        const rememberBox = document.createElement('input');
        rememberBox.type = 'checkbox';
        rememberBox.checked = rememberSpeed;
        rememberBox.addEventListener('change', () => {
            rememberSpeed = rememberBox.checked;
            writeOption('nx.rememberSpeed', rememberSpeed);
            if (rememberSpeed) {
                const video = getActiveVideo();
                savedSpeed = video ? (video.playbackRate || 1) : savedSpeed;
                writeOption('nx.speed', savedSpeed);
            }
        });
        const rememberText = document.createElement('span');
        rememberText.textContent = T.rememberSpeed;
        rememberRow.append(rememberBox, rememberText);
        panel.appendChild(rememberRow);
        const footer = document.createElement('div');
        footer.style.cssText = 'display:flex;gap:8px;margin-top:12px;';
        const base = 'flex:1;text-align:center;padding:8px 10px;border-radius:8px;font:600 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;border:0;';
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.textContent = T.resetDefaults;
        reset.style.cssText = base + 'background:#3a3a3a;color:#fff;';
        reset.addEventListener('click', () => {
            shortcutDraft = Object.assign({}, SHORTCUT_DEFAULTS);
            recordingAction = null;
            renderShortcutPanel();
        });
        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = T.close;
        close.style.cssText = base + 'background:#2a2a2a;color:#ddd;';
        close.addEventListener('click', () => closeShortcutPanel(true));
        footer.append(reset, close);
        panel.appendChild(footer);
        const credit = document.createElement('div');
        credit.style.cssText = 'margin-top:14px;text-align:center;color:#9a9a9a;font:12px/1.4 system-ui,-apple-system,sans-serif;';
        credit.appendChild(document.createTextNode('made with ❤️ by '));
        const creditLink = document.createElement('a');
        creditLink.href = 'https://github.com/enswrdev';
        creditLink.target = '_blank';
        creditLink.rel = 'noopener noreferrer';
        creditLink.textContent = 'enswrdev';
        creditLink.style.cssText = 'color:#e01e37;font-weight:700;text-decoration:none;';
        credit.appendChild(creditLink);
        panel.appendChild(credit);
        document.body.appendChild(panel);
    }

    const TOUCH_BAR_ID = 'nexus-touch-bar';
    const TOUCH_ICONS = {
        seekBack10: '<path d="M11 6 5 12l6 6zM19 6l-6 6 6 6z" fill="currentColor" stroke="none"/>',
        seekForward10: '<path d="M4 6l7 6-7 6zM13 6l7 6-7 6z" fill="currentColor" stroke="none"/>',
        seekBack30: '<path d="M11 6 5 12l6 6zM19 6l-6 6 6 6z" fill="currentColor" stroke="none"/><path d="M8 21h8"/>',
        seekForward30: '<path d="M4 6l7 6-7 6zM13 6l7 6-7 6z" fill="currentColor" stroke="none"/><path d="M8 21h8"/>',
        speedUp: '<path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor" stroke="none"/>',
        speedDown: '<path d="M13 22 4 10h6l-1-8 9 12h-6z" fill="currentColor" stroke="none"/>',
        speedReset: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4h4"/>',
        cinemaMode: '<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/>',
        loopVideo: '<path d="M17 2l3 3-3 3M20 5H7a3 3 0 0 0-3 3v2M7 22l-3-3 3-3M4 19h13a3 3 0 0 0 3-3v-2"/>',
        pip: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11" width="7" height="5" rx="1" fill="currentColor"/>',
        screenshot: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="14" r="3"/>',
        copyLink: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
        addBookmark: '<path d="M7 3h10v18l-5-4-5 4z"/><path d="M12 8v5M9.5 10.5h5"/>',
        prevBookmark: '<path d="M7 3h10v18l-5-4-5 4z"/><path d="M14 10l-4 3 4 3"/>',
        nextBookmark: '<path d="M7 3h10v18l-5-4-5 4z"/><path d="M10 10l4 3-4 3"/>',
        openBookmarks: '<path d="M5 4h14M5 9h14M5 14h9M5 19h6"/>',
        openShortcuts: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6"/>'
    };

    function touchIcon(id) {
        const body = TOUCH_ICONS[id] || TOUCH_ICONS.openShortcuts;
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
    }

    function updateTouchStates(bar) {
        if (!bar || !bar.isConnected) return;
        const video = getActiveVideo();
        SHORTCUT_ACTIONS.forEach(item => {
            const button = bar.querySelector('button[data-action="' + item.id + '"]');
            if (!button) return;
            const on = (item.id === 'cinemaMode' && cinemaEnabled) ||
                (item.id === 'loopVideo' && !!(video && video.loop)) ||
                (item.id === 'pip' && !!document.pictureInPictureElement);
            button.style.background = on ? '#e01e37' : 'var(--yt-spec-badge-chip-background, rgba(128,128,128,.22))';
            button.style.color = on ? '#fff' : 'var(--yt-spec-text-primary, currentColor)';
            button.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    }

    function buildTouchBar() {
        const bar = document.createElement('div');
        bar.id = TOUCH_BAR_ID;
        bar.setAttribute('role', 'toolbar');
        bar.setAttribute('aria-label', T.touchMenu);
        bar.style.cssText = 'display:flex;gap:8px;align-items:stretch;overflow-x:auto;padding:4px 0 8px;margin:2px 0 4px;max-width:100%;';
        SHORTCUT_ACTIONS.forEach(item => {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.action = item.id;
            const label = T[item.label] || item.id;
            button.title = label;
            button.setAttribute('aria-label', label);
            button.style.cssText = 'flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:86px;min-height:58px;padding:6px 4px;border-radius:10px;border:1px solid var(--yt-spec-10-percent-layer, rgba(128,128,128,.35));background:var(--yt-spec-badge-chip-background, rgba(128,128,128,.22));color:var(--yt-spec-text-primary, currentColor);font:11px/1.15 system-ui,-apple-system,sans-serif;cursor:pointer;touch-action:manipulation;user-select:none;text-align:center;';
            button.innerHTML = touchIcon(item.id);
            const text = document.createElement('span');
            text.textContent = label;
            text.style.cssText = 'display:block;max-width:80px;overflow-wrap:anywhere;';
            button.appendChild(text);
            button.addEventListener('click', () => {
                executeShortcut(item);
                updateTouchStates(bar);
                setTimeout(() => updateTouchStates(bar), 350);
            });
            bar.appendChild(button);
        });
        updateTouchStates(bar);
        return bar;
    }

    function refreshTouchBar() {
        const existing = document.getElementById(TOUCH_BAR_ID);
        const active = config.touchMenu && /^\/watch/.test(location.pathname);
        if (!active) {
            if (existing) existing.remove();
            return;
        }
        if (existing && existing.isConnected) {
            updateTouchStates(existing);
            return;
        }
        if (!document.body) return;
        const meta = document.querySelector('ytd-watch-metadata');
        const topRow = meta && meta.querySelector('#top-row');
        if (!meta || !topRow || !topRow.parentElement) return;
        topRow.parentElement.insertBefore(buildTouchBar(), topRow);
    }

    function init() {
        PAGE.addEventListener('keydown', handleShortcutKeydown, true);
        PAGE.addEventListener('keyup', handleShortcutKeyup, true);
        document.addEventListener('fullscreenchange', () => {
            const osd = document.getElementById('nexus-osd');
            if (osd) osd.remove();
            if (document.fullscreenElement && cinemaEnabled) setCinema(false);
        });
        document.addEventListener('yt-navigate-finish', () => { exitPipIfActive(); applyShortsMode(); refreshTouchBar(); setTimeout(reapplySavedSpeed, 700); });
        document.addEventListener('loadeddata', () => setTimeout(reapplySavedSpeed, 300), true);
        document.addEventListener('play', () => setTimeout(reapplySavedSpeed, 300), true);
        applyShortsMode();
        refreshTouchBar();
        if (window.location.hostname.includes('music.youtube.com')) {
            setupYouTubeMusicObserver();
        } else {
            applyYtBranding();
        }
    }

    installAdBlockEngine();
    buildMenu();

    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
