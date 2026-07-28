/*
 *재고 확인
  → 재고 확인 결과로 결제
  → 결제 결과로 배송 준비
  → 최종 결과 출력
*/

checkStock('키보드')
  .then((product) => {
    return makePayment(product);
  })
  .then((paymentResult) => {
    return prepareDelivery(paymentResult);
  })
  .then((deliveryResult) => {
    console.log(deliveryResult);
  })
  .catch((error) => {
    console.log(`주문 실패: ${error.message}`);
  });
