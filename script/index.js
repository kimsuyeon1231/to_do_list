document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector(".to_do_list");
    const addBtn = document.querySelector(".puls");

    const beforeLi = document.querySelector(".memo_before"); // 입력용
    const beforeInput = beforeLi.querySelector(".text_input");

    const afterTemplate = document.querySelector(".memo_after"); // 템플릿

    function addTodo() {
        const text = beforeInput.value.trim();
        if (text === "") {
        beforeInput.focus();
        return;
        }

      // 템플릿 복제
        const newItem = afterTemplate.cloneNode(true);
      newItem.style.display = "flex"; // 애프터 보이게

        const memoInput = newItem.querySelector(".memo");
      memoInput.value = text; // 사용자가 입력한 내용 넣기

      // 체크박스 / span 등은 템플릿 그대로 재사용
      list.insertBefore(newItem, beforeLi); // 입력줄 위에 쌓이게

      // 입력창 비우기 + 포커스
        beforeInput.value = "";
        beforeInput.focus();
    }

    // 버튼 클릭 시 추가
    addBtn.addEventListener("click", addTodo);

    });