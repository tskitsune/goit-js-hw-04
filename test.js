/*Task-13*/
// Створіть об'єкт calculator з наступними методами:
// read(a, b) - приймає два аргумента і зберігає їх як властивості об'єкта,
// sum() - повертає сумму збереженних значень (з перевіркою на наявність властивостей в об'єкті),
// mult() - перемножає збереженні значення і повертає результат (з перевіркою на наявність властивостей в об'єкті),
// винесіть перевірку на наявність властивостей в об'єкті в окремий метод exist().

// Якщо вказані властивості в обʼєкті відсутні (тобто метод exist повертає false),
// методи sum і mult мають повертати рядок 'No such propeties'
/*
calculator = {
  read(a, b) {
    this.a = a;
    this.b = b;
  },
  sum() {
    if (this.exist()) {
      return this.a + this.b;
    }
    return 'No such propeties';
  },
  mult() {
    if (this.exist()) {
      return this.a * this.b;
    }
    return 'No such propeties';
  },
  exist() {
    if (this.a && this.b) {
      return true;
    }
    return false;
  }
};

calculator.read(5);
console.log(calculator);
console.log(calculator.sum());
console.log(calculator.mult());

*/


const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};

const account = {
  balance: 0,

  transactions: [],

  createTransaction(amount, type) {
    return { id: amount, amount, type }; 
  },
  deposit(amount) {
    this.balance += amount;
    this.transactions.push(this.createTransaction(amount, Transaction.DEPOSIT));
  },
  withdraw(amount) {
    if (this.balance < amount) {
      console.log("зняття такої суми не можливе, недостатньо коштів");
      return;
    }

    this.balance -= amount;
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
  },
  getBalance() {
    return this.balance;
  },
  getTransactionDetails(id) {
    for (const item of this.transactions) {
      if (item.id === id) {
        return item;
      }
    }

    return "Not found";
  },
  getTransactionTotal(type) {
    let sum = 0;

    for (const transaction of this.transactions) {
      if (transaction.type === type) {
        sum += transaction.amount;
      }
    }

    return sum;
  },
};

account.deposit(200);
account.deposit(300);

account.withdraw(100);

console.log(account.getTransactionTotal(Transaction.WITHDRAW));
