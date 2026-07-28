/*
 * checkStock("키보드")의 결과를 기다린 후 product에 저장한다.
 → product를 이용한 결제 결과를 기다린 후 paymentResult에 저장한다.
 → 결제 결과를 이용한 배송 준비 결과를 기다린다.
 → 최종 결과를 출력한다.
*/
async function orderProduct() {
  try {
    const product = await checkStock('키보드');
    const paymentResult = await makePayment(product);
    const deliveryResult = await prepareDelivery(paymentResult);

    console.log(deliveryResult);
  } catch (error) {
    console.log(`주문 실패: ${error.message}`);
  }
}
orderProduct();
