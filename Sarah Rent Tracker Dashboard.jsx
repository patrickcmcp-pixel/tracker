function App() {
  const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [payments, setPayments] = React.useState([
    { item: 'Cleaning', cost: 250, datePaid: '2026-01-15' }
  ]);
  const [newPayment, setNewPayment] = React.useState({ item: '', cost: '', datePaid: '' });
  const [showAddForm, setShowAddForm] = React.useState(false);

  const monthlyRent = 1100;
  const moveInDate = new Date('2025-11-15');

  const calculateOwed = (checkDate) => {
    const check = new Date(checkDate);
    const monthsPassed = Math.floor((check - moveInDate) / (1000 * 60 * 60 * 24 * 30.44));
    const totalOwed = (monthsPassed + 1) * monthlyRent;

    const totalPaid = payments
      .filter(p => new Date(p.datePaid) <= check)
      .reduce((sum, p) => sum + p.cost, 0);

    return {
      totalOwed,
      totalPaid,
      balance: totalOwed - totalPaid,
      monthsPassed: monthsPassed + 1
    };
  };

  const handleAddPayment = () => {
    if (newPayment.item && newPayment.cost && newPayment.datePaid) {
      setPayments([...payments, { ...newPayment, cost: parseFloat(newPayment.cost) }]);
      setNewPayment({ item: '', cost: '', datePaid: '' });
      setShowAddForm(false);
    }
  };

  const handleDeletePayment = (index) => {
    setPayments(payments.filter((_, i) => i !== index));
  };

  const result = calculateOwed(selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-900 mb-8">
          Sarah Rent Tracker Dashboard
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Select Date to Check Balance:
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-3 border-2 border-indigo-300 rounded-lg text-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-indigo-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Move-in Date</p>
              <p className="text-xl font-bold text-indigo-900">November 15, 2025</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Monthly Rent</p>
              <p className="text-xl font-bold text-indigo-900">${monthlyRent.toLocaleString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <p className="text-sm text-gray-600 mb-1">Months Passed</p>
              <p className="text-2xl font-bold text-blue-700">{result.monthsPassed}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
              <p className="text-sm text-gray-600 mb-1">Total Owed</p>
              <p className="text-2xl font-bold text-red-700">${result.totalOwed.toLocaleString()}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200">
              <p className="text-sm text-gray-600 mb-1">Total Paid</p>
              <p className="text-2xl font-bold text-green-700">${result.totalPaid.toLocaleString()}</p>
            </div>
          </div>

          <div className={`p-6 rounded-lg border-4 ${result.balance > 0 ? 'bg-red-100 border-red-400' : 'bg-green-100 border-green-400'}`}>
            <p className="text-lg text-gray-700 mb-2">Current Balance:</p>
            <p className={`text-4xl font-bold ${result.balance > 0 ? 'text-red-700' : 'text-green-700'}`}>
              ${Math.abs(result.balance).toLocaleString()}
              {result.balance > 0 ? ' OWED' : ' CREDIT'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Payments Made</h2>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold"
            >
              {showAddForm ? 'Cancel' : '+ Add Payment'}
            </button>
          </div>

          {showAddForm && (
            <div className="bg-indigo-50 p-4 rounded-lg mb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Item (e.g., Furniture)"
                  value={newPayment.item}
                  onChange={(e) => setNewPayment({...newPayment, item: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded"
                />
                <input
                  type="number"
                  placeholder="Cost"
                  value={newPayment.cost}
                  onChange={(e) => setNewPayment({...newPayment, cost: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded"
                />
                <input
                  type="date"
                  value={newPayment.datePaid}
                  onChange={(e) => setNewPayment({...newPayment, datePaid: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded"
                />
              </div>
              <button
                onClick={handleAddPayment}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold"
              >
                Save Payment
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2 text-left">Item</th>
                  <th className="px-4 py-2 text-left">Cost</th>
                  <th className="px-4 py-2 text-left">Date Paid</th>
                  <th className="px-4 py-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-4 py-4 text-center text-gray-500">
                      No payments recorded yet
                    </td>
                  </tr>
                ) : (
                  payments.map((payment, index) => (
                    <tr key={index} className="border-t">
                      <td className="px-4 py-3">{payment.item}</td>
                      <td className="px-4 py-3">${payment.cost.toLocaleString()}</td>
                      <td className="px-4 py-3">{new Date(payment.datePaid).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleDeletePayment(index)}
                          className="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}