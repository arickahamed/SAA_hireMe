exports.processMockPayment = async (amount) => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    status: "SUCCESS",
    transactionId: "TXN_" + Date.now(),
    amount,
  };
};
