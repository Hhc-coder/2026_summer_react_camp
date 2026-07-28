function checkStock(product) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (product === '키보드') {
        console.log(`${product} 재고 확인 완료`);
        resolve(product);
      } else {
        reject(new Error('상품의 재고가 없습니다.'));
      }
    }, 1000);
  });
}

function makePayment(product) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const paymentResult = `${product} 결제 완료`;
      console.log(paymentResult);
      resolve(paymentResult);
    }, 1000);
  });
}

function prepareDelivery(paymentResult) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = paymentResult.replace(' 결제 완료', '');
      resolve(`${product} 배송 준비 완료`);
    }, 1000);
  });
}

async function orderProduct() {
  const product = await checkStock('키보드');
  const paymentResult = await makePayment(product);
  const deliveryResult = await prepareDelivery(paymentResult);

  console.log(deliveryResult);
}

orderProduct();
