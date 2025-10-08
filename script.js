// ========================================
// ハンバーガーメニュー
// ========================================
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('is-open');
    nav.classList.toggle('is-open');
  });

  // ナビゲーションリンクをクリックしたらメニューを閉じる
  const navLinks = document.querySelectorAll('.nav__link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      nav.classList.remove('is-open');
    });
  });
}

// ========================================
// 建築事例スライダー
// ========================================
const worksSlider = () => {
  const slider = document.querySelector('.section__works__slider');
  if (!slider) return;

  const items = slider.querySelectorAll('.section__works__item');
  const prevBtn = document.querySelector('.section__works__btn--prev');
  const nextBtn = document.querySelector('.section__works__btn--next');

  let currentIndex = 0;

  const showSlide = (index) => {
    items.forEach(item => {
      item.classList.remove('is-active');
      item.style.display = 'none';
    });

    items[index].style.display = 'block';
    items[index].classList.add('is-active');
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % items.length;
    showSlide(currentIndex);
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    showSlide(currentIndex);
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', prevSlide);
  }

  // サムネイルクリック処理
  const thumbs = slider.querySelectorAll('.section__works__thumb');
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      const parentItem = thumb.closest('.section__works__item');
      const mainImg = parentItem.querySelector('.section__works__figure img');
      const thumbImg = thumb.querySelector('img');

      // サムネイルの画像をメイン画像に設定
      const tempSrc = mainImg.src;
      mainImg.src = thumbImg.src;
      thumbImg.src = tempSrc;

      // アクティブ状態を切り替え
      parentItem.querySelectorAll('.section__works__thumb').forEach(t => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
    });
  });

  // 初期表示
  showSlide(0);
};

// ========================================
// 選ばれる理由スライダー
// ========================================
const reasonSlider = () => {
  const slider = document.querySelector('.section__reason__slider');
  if (!slider) return;

  const figures = slider.querySelectorAll('.section__reason__figure');
  const prevBtn = document.querySelector('.section__reason__btn--prev');
  const nextBtn = document.querySelector('.section__reason__btn--next');
  const pagination = document.querySelector('.section__reason__pagination');

  let currentIndex = 0;

  // ページネーションドットを作成
  if (pagination && figures.length > 1) {
    figures.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'section__reason__dot';
      dot.style.cssText = `
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: ${index === 0 ? '#333' : '#ddd'};
        border: none;
        cursor: pointer;
        transition: background 0.3s;
      `;
      dot.addEventListener('click', () => showSlide(index));
      pagination.appendChild(dot);
    });
  }

  const showSlide = (index) => {
    if (figures.length === 0) return;

    figures.forEach((fig, i) => {
      fig.style.display = i === index ? 'block' : 'none';
    });

    const dots = pagination?.querySelectorAll('.section__reason__dot');
    dots?.forEach((dot, i) => {
      dot.style.background = i === index ? '#333' : '#ddd';
    });

    currentIndex = index;
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % figures.length;
    showSlide(currentIndex);
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + figures.length) % figures.length;
    showSlide(currentIndex);
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
  }

  // 初期表示
  if (figures.length > 0) {
    showSlide(0);
  }
};

// ========================================
// スムーススクロール
// ========================================
const smoothScroll = () => {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const headerOffset = 0;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
};

// ========================================
// フォームバリデーション
// ========================================
const formValidation = () => {
  const form = document.querySelector('.section__form__form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    const checkbox = form.querySelector('.section__form__checkbox-input');

    if (!checkbox.checked) {
      e.preventDefault();
      alert('プライバシーポリシーに同意してください。');
      return false;
    }

    // ここで実際の送信処理を行う
    // 例: fetch APIを使ったAjax送信など
  });
};

// ========================================
// 郵便番号から住所検索（ダミー実装）
// ========================================
const postalSearch = () => {
  const searchBtn = document.querySelector('.section__form__btn-search');
  if (!searchBtn) return;

  searchBtn.addEventListener('click', () => {
    const postalInput = document.querySelector('.section__form__input--postal');
    const addressInput = postalInput?.closest('.section__form__form')
      .querySelector('.section__form__row:last-of-type .section__form__input');

    if (postalInput && addressInput) {
      // 実際にはAPIを使って住所を取得
      // ここではダミー実装
      const postal = postalInput.value;
      if (postal) {
        addressInput.value = '愛知県名古屋市'; // ダミーデータ
        alert('住所を取得しました');
      } else {
        alert('郵便番号を入力してください');
      }
    }
  });
};

// ========================================
// インターセクションオブザーバー（スクロールアニメーション）
// ========================================
const scrollAnimation = () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // アニメーション対象の要素
  const targets = document.querySelectorAll(`
    .section__concept,
    .section__works,
    .section__reason,
    .section__voice,
    .section__area,
    .section__numbers,
    .section__quality,
    .section__cta,
    .section__form,
    .section__company
  `);

  targets.forEach(target => {
    target.style.opacity = '0';
    target.style.transform = 'translateY(30px)';
    target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(target);
  });
};

// ========================================
// メインスライド機能（左右固定、中央スライド）
// ========================================
const mainSlideSetup = () => {
  // タッチスワイプ対応
  let startX = 0;
  let scrollLeft = 0;
  const main = document.querySelector('.main');

  if (!main) return;

  main.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX;
    scrollLeft = window.pageXOffset;
  });

  main.addEventListener('touchmove', (e) => {
    if (!startX) return;

    const x = e.touches[0].pageX;
    const walk = (startX - x) * 2;

    // 横スクロールは制限（縦スクロールのみ）
    // 必要に応じて実装
  });

  main.addEventListener('touchend', () => {
    startX = 0;
  });
};

// ========================================
// 初期化
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  worksSlider();
  reasonSlider();
  smoothScroll();
  formValidation();
  postalSearch();
  scrollAnimation();
  mainSlideSetup();
});

// ========================================
// ウィンドウリサイズ対応
// ========================================
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // リサイズ時の処理
  }, 250);
});
