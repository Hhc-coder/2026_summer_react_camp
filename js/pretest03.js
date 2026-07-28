function food() {
  console.log('김밥 주문 접수');

  setTimeout(() => {
    console.log('김밥 완성');
  }, 2000);

  console.log('라면 주문 접수');

  setTimeout(() => {
    console.log('라면 완성');
  }, 1000);

  console.log('모든 주문 접수 완료');
};

food();