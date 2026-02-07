document.addEventListener('DOMContentLoaded', function() {
    const dropdownButton = document.querySelector('.dropdown-button');
    const dropdownContent = document.querySelector('.dropdown-content');

    if (dropdownButton && dropdownContent) {
        dropdownButton.addEventListener('click', function() {
            dropdownContent.classList.toggle('show');
        });

        // إغلاق القائمة عند النقر خارجها (تم الاحتفاظ به)
        document.addEventListener('click', function(event) {
            if (!dropdownContent.contains(event.target) && !dropdownButton.contains(event.target)) {
                dropdownContent.classList.remove('show');
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. التحكم في الوضع الليلي/النهاري
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // 2. التحكم في حجم الخط
    const fontBtns = document.querySelectorAll('.font-btn');
    fontBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const size = btn.getAttribute('data-size');
            document.body.className = document.body.className.replace(/font-\w+/g, '');
            document.body.classList.add(`font-${size}`);
            localStorage.setItem('font-size', size);
        });
    });

    // 3. تغيير اللغة (تبديل الاتجاه والنصوص)
    const langBtn = document.getElementById('lang-toggle');
    langBtn.addEventListener('click', () => {
        const currentDir = document.documentElement.getAttribute('dir');
        const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
        const newLang = newDir === 'rtl' ? 'ar' : 'en';
        
        document.documentElement.setAttribute('dir', newDir);
        document.documentElement.setAttribute('lang', newLang);
        localStorage.setItem('dir', newDir);
        
        // تحديث نص الزر
        langBtn.innerText = newLang === 'ar' ? 'English' : 'العربية';
        
        // ملاحظة: في الموقع الحقيقي، ستحتاج لاستبدال النصوص البرمجية هنا أو إعادة توجيه المستخدم
        alert(newLang === 'ar' ? 'تم تغيير الاتجاه للعربية' : 'Direction changed to LTR');
    });

    // استعادة الإعدادات المحفوظة
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

    const savedFontSize = localStorage.getItem('font-size');
    if (savedFontSize) document.body.classList.add(`font-${savedFontSize}`);

    const savedDir = localStorage.getItem('dir');
    if (savedDir) {
        document.documentElement.setAttribute('dir', savedDir);
        langBtn.innerText = savedDir === 'rtl' ? 'English' : 'العربية';
    }
});