/*ドロワー
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const drawerMenu = document.getElementById('drawer-menu');
    const closeButton = document.getElementById('close-button');
    const overlay = document.getElementById('overlay');

    // ハンバーガーアイコンをクリックしたらメニューとオーバーレイを表示
    hamburger.addEventListener('click', () => {
        drawerMenu.classList.add('is-active');
        overlay.classList.add('is-active');
    });

    // 閉じるボタンかオーバーレイをクリックしたらメニューとオーバーレイを非表示
    closeButton.addEventListener('click', () => {
        drawerMenu.classList.remove('is-active');
        overlay.classList.remove('is-active');
    });

    overlay.addEventListener('click', () => {
        drawerMenu.classList.remove('is-active');
        overlay.classList.remove('is-active');
    });
});

*/

/*faq よくあるご質問

document.addEventListener('DOMContentLoaded', () => {
    // セレクタを .faq__question に変更
    const faqQuestions = document.querySelectorAll('.faq__question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            
            question.classList.toggle('is-open');

            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });
});
*/

document.addEventListener("DOMContentLoaded", () => {
  // すべてのFAQアイテムを取得
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
    // 各アイテム内の質問部分（`faq__question`）を取得
    const question = item.querySelector(".faq__question");

    // 質問部分にクリックイベントを追加
    question.addEventListener("click", () => {
      // クリックされたアイテムに`.is-open`クラスがあれば削除し、なければ追加
      item.classList.toggle("is-open");
    });
  });
});
//ドロワー

$(function () {
  // ハンバーガーメニューがクリックされたときの処理
  $("#hamburger").on("click", function () {
    $("#drawer-menu").addClass("is-active");
    $("#overlay").addClass("is-active");
    $("#hamburger").addClass("is-active");
  });

  //閉じるボタンがクリックされたときの処理
  $("#close-button").on("click", function () {
    $("#drawer-menu").removeClass("is-active");
    $("#overlay").removeClass("is-active");
    $("#hamburger").removeClass("is-active");
  });

  // オーバーレイがクリックされたときの処理
  $("#overlay").on("click", function () {
    $("#drawer-menu").removeClass("is-active");
    $("#overlay").removeClass("is-active");
  });
});

//faq よくある質問

$(function () {
  // ページが完全に読み込まれたときに実行
  $(".faq__question").on("click", function () {
    // クリックされた要素に'is-open'クラスを付け外し
    $(this).toggleClass("is-open");

    // クリックされた要素の次の要素（回答）を表示・非表示
    $(this).next().slideToggle();
  });
});

//スワイパー

const swiper = new Swiper(".swiper", {
  loop: true, // ループ
  speed: 1500, // 少しゆっくり(デフォルトは300)
  slidesPerView: 1.5, // 一度に表示する枚数
  spaceBetween: 30, // スライド間の距離
  centeredSlides: true, // アクティブなスライドを中央にする
  autoplay: {
    // 自動再生
    delay: 1000, // 1秒後に次のスライド
    disableOnInteraction: false, // 矢印をクリックしても自動再生を止めない
  },
  // ページネーション
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  // 前後の矢印
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
