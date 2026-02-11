'use strict';
{
    const countEl = document.getElementById("count");
    const loader = document.getElementById("loader");

    let count = 0;
    let fakeSpeed = 20; // 数字の進む速さ

    const counter = setInterval(() => {
    if (count < 90) {
        count++;
        countEl.textContent = count;
    }
    }, fakeSpeed);

    // ページ読み込み完了
    window.addEventListener("load", () => {
    const finish = setInterval(() => {
        if (count < 100) {
        count++;
        countEl.textContent = count;
        } else {
        clearInterval(counter);
        clearInterval(finish);
        loader.classList.add("is-hidden");
        }
    }, 20);
    });

    const menuBtn = document.querySelector('.header__btn');
    const closeBtn = document.querySelector('.nav__btn');
    const nav = document.querySelector('.nav');

    menuBtn.addEventListener('click', () => {
    nav.classList.add('is-open');
    });

    closeBtn.addEventListener('click', () => {
    nav.classList.remove('is-open');
    });

    const toggleButtons = document.querySelectorAll('.nav__toggle');

    toggleButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault(); // aタグ誤作動防止（保険）

        const parentItem = btn.closest('.nav__item');
        parentItem.classList.toggle('is-open');
    });
    });

    const items = document.querySelectorAll('.nav__item--has-sub');

    items.forEach(item => {
    let timer;

    item.addEventListener('mouseenter', () => {
        clearTimeout(timer);
        item.classList.add('is-hover');
        item.classList.remove('is-leaving');
    });

    item.addEventListener('mouseleave', () => {
        item.classList.add('is-leaving');
        timer = setTimeout(() => {
        item.classList.remove('is-hover');
        item.classList.remove('is-leaving');
        }, 200); // ← 余韻の時間
    });
    });

    const modal = document.getElementById("modal");
    const modalImg = modal.querySelector(".modal__img");
    const modalTitle = modal.querySelector(".modal__title");
    const modalDesc = modal.querySelector(".modal__desc");
    const modalClose = modal.querySelector(".modal__close");

    const triggers = document.querySelectorAll(".works__trigger");

    // open modal
    triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
        const img = trigger.dataset.img;
        const title = trigger.dataset.title || "";
        const desc = trigger.dataset.desc || "";

        modalImg.src = img;
        modalImg.hidden = false;

        modalTitle.textContent = title;
        modalTitle.setAttribute("aria-hidden", title ? "false" : "true");

        if (desc) {
        modalDesc.textContent = desc;
        modalDesc.style.display = "block";
        } else {
        modalDesc.style.display = "none";
        }

        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
    });
    });

    // close modal
    function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    }

    modalClose.addEventListener("click", closeModal);
}