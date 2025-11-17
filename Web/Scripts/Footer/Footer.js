document.addEventListener("DOMContentLoaded", function () {
    const footer = document.querySelector(".ss-footer");
    const closeBtn = document.querySelector(".footer-close-btn");
    if (!footer) return;

    let footerVisible = false;
    let atBottomOnce = false; // đánh dấu đã chạm đáy 1 lần

    // Khi cuộn trang
    window.addEventListener("scroll", () => {
        const scrollPosition = window.scrollY + window.innerHeight;
        const pageHeight = document.body.scrollHeight;

        // Khi chạm đáy lần đầu -> chỉ đánh dấu, chưa hiện
        if (scrollPosition >= pageHeight - 5 && !atBottomOnce) {
            atBottomOnce = true;
        }

        // Khi cuộn lên -> ẩn footer và reset
        if (scrollPosition < pageHeight - 150 && footerVisible) {
            footer.classList.remove("active");
            footerVisible = false;
            atBottomOnce = false; // cuộn lên là phải reset
        }
    });

    // Khi cuộn thêm (wheel) — lần thứ 2 mới bật footer
    window.addEventListener("wheel", (e) => {
        const scrollPosition = window.scrollY + window.innerHeight;
        const pageHeight = document.body.scrollHeight;

        // Nếu đã chạm đáy 1 lần, và người dùng cuộn xuống thêm
        if (scrollPosition >= pageHeight - 5 && e.deltaY > 0 && atBottomOnce && !footerVisible) {
            footer.classList.add("active");
            footerVisible = true;
        }
    });

    // Khi bấm nút X -> tắt footer
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            footer.classList.remove("active");
            footerVisible = false;
        });
    }
});
