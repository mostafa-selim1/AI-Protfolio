// 1. تأثير النص المتحرك (Typing Effect) في شاشة البدء
const words = ["AI Engineer"];
let i = 0;
let timer;

function typingEffect() {
    let word = words[i].split("");
    var loopTyping = function() {
        if (word.length > 0) {
            document.querySelector('.typing-text').innerHTML += word.shift();
        } else {
            setTimeout(deletingEffect, 2000);
            return false;
        }
        timer = setTimeout(loopTyping, 100);
    };
    loopTyping();
}

function deletingEffect() {
    let word = words[i];
    var loopDeleting = function() {
        if (word.length > 0) {
            word = word.substring(0, word.length - 1);
            document.querySelector('.typing-text').innerHTML = word;
        } else {
            if (words.length > (i + 1)) {
                i++;
            } else {
                i = 0;
            }
            setTimeout(typingEffect, 500);
            return false;
        }
        timer = setTimeout(loopDeleting, 50);
    };
    loopDeleting();
}

typingEffect();

// 2. تغيير شفافية الهيدر وصعود زر الأعلى عند عمل سكرول
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    header.classList.toggle('sticky', window.scrollY > 50);
    
    if (window.scrollY > 500) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

// عند الضغط على زر الصعود للأعلى
document.getElementById('scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
});

// 3. نظام فلاتر المشاريع (Portfolio Filter)
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // إزالة الكلاس النشط من باقي الأزرار وإضافته للمضغطوط عليه
        filterButtons.forEach(button => button.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 50);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

