document.getElementById('secretMessageBtn').addEventListener('click', function() {
    const secretMessage = document.getElementById('secretMessage');
    
    // Hiện tin nhắn bí mật
    if (secretMessage.style.display === 'none' || secretMessage.style.display === '') {
        secretMessage.style.display = 'block';
        this.textContent = "Đã đọc rồi à? "; // Đổi text nút sau khi mở
        
        // (Tùy chọn) Thêm âm nhạc lãng mạn khi mở
        // const audio = new Audio('cute_romantic_music.mp3');
        // audio.play();

    } else {
        // Nếu đã mở rồi, có thể cuộn lên đầu hoặc làm gì đó khác
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Tạo hiệu ứng trái tim bay từ nút
    const buttonRect = this.getBoundingClientRect();
    for (let i = 0; i < 5; i++) { // 5 trái tim
        const heart = document.createElement('span');
        heart.classList.add('flying-heart');
        heart.textContent = '❤️';
        
        // Vị trí xuất phát ngẫu nhiên quanh nút
        heart.style.left = `${buttonRect.left + buttonRect.width / 2 + (Math.random() - 0.5) * 40}px`;
        heart.style.top = `${buttonRect.top + buttonRect.height / 2 + (Math.random() - 0.5) * 20}px`;
        
        document.body.appendChild(heart);

        // Xóa trái tim sau khi animation kết thúc
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }
});


// Hiệu ứng trái tim bay ngẫu nhiên trên nền
function createRandomHeart() {
    const heart = document.createElement('span');
    heart.classList.add('flying-heart');
    heart.textContent = '💖'; // Hoặc '❤️', '💕'
    
    const size = Math.random() * 20 + 10; // Kích thước từ 10px đến 30px
    heart.style.fontSize = `${size}px`;
    heart.style.left = `${Math.random() * 100}vw`; // Vị trí ngẫu nhiên chiều ngang
    heart.style.top = `${Math.random() * 100}vh`; // Vị trí ngẫu nhiên chiều dọc
    heart.style.animationDuration = `${Math.random() * 3 + 2}s`; // Thời gian bay từ 2-5s
    heart.style.opacity = Math.random(); // Độ trong suốt ngẫu nhiên

    document.querySelector('.background-effects').appendChild(heart);

    // Xóa trái tim sau khi animation kết thúc để tránh làm đầy DOM
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Tạo trái tim ngẫu nhiên mỗi vài giây
setInterval(createRandomHeart, 1000); // Mỗi 1 giây một trái tim