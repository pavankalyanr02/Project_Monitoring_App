import { useMemo, useState } from "react";

import {
  Wallet,
  Plus,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  IndianRupee,
  Trash2,
  X,
  ReceiptText,
  CalendarDays,
} from "lucide-react";

const BudgetManagement = ({ projectName = "Project" }) => {
  const [totalBudget] = useState(5000000);

  const [expenses, setExpenses] = useState([
    {
      id: 1,
      name: "Cloud Infrastructure Setup",
      category: "Infrastructure",
      amount: 120000,
      date: "2026-09-08",
      description: "Initial cloud infrastructure configuration",
    },
    {
      id: 2,
      name: "Frontend Development Resources",
      category: "Development",
      amount: 850000,
      date: "2026-09-06",
      description: "Frontend development and engineering resources",
    },
    {
      id: 3,
      name: "Backend Development",
      category: "Development",
      amount: 650000,
      date: "2026-09-04",
      description: "Backend services and API development",
    },
    {
      id: 4,
      name: "Testing Tools",
      category: "Testing",
      amount: 400000,
      date: "2026-09-02",
      description: "Testing tools and quality assurance",
    },
    {
      id: 5,
      name: "Project Resources",
      category: "Resources",
      amount: 830000,
      date: "2026-08-30",
      description: "Project resources and operational expenses",
    },
  ]);

  const [showModal, setShowModal] = useState(false);

  const [newExpense, setNewExpense] = useState({
    name: "",
    category: "Development",
    amount: "",
    date: "",
    description: "",
  });

  const categories = [
    "Development",
    "Infrastructure",
    "Testing",
    "Resources",
    "Miscellaneous",
  ];

  const categoryBudgets = {
    Development: 1500000,
    Infrastructure: 1000000,
    Testing: 800000,
    Resources: 1200000,
    Miscellaneous: 500000,
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const totalSpent = useMemo(() => {
    return expenses.reduce(
      (total, expense) => total + Number(expense.amount),
      0
    );
  }, [expenses]);

  const remainingBudget = totalBudget - totalSpent;

  const utilization = Math.min(
    Math.round((totalSpent / totalBudget) * 100),
    100
  );

  const getBudgetStatus = () => {
    if (utilization >= 85) {
      return {
        label: "Critical",
        color: "text-rose-600",
        bg: "bg-rose-50",
        border: "border-rose-200",
        progress: "bg-rose-500",
      };
    }

    if (utilization >= 65) {
      return {
        label: "Warning",
        color: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-200",
        progress: "bg-amber-500",
      };
    }

    return {
      label: "Healthy",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      progress: "bg-emerald-500",
    };
  };

  const budgetStatus = getBudgetStatus();

  const getCategorySpent = (category) => {
    return expenses
      .filter((expense) => expense.category === category)
      .reduce(
        (total, expense) =>
          total + Number(expense.amount),
        0
      );
  };

  const handleAddExpense = (event) => {
    event.preventDefault();

    if (
      !newExpense.name.trim() ||
      !newExpense.amount ||
      !newExpense.date
    ) {
      return;
    }

    const expense = {
      id: Date.now(),
      name: newExpense.name,
      category: newExpense.category,
      amount: Number(newExpense.amount),
      date: newExpense.date,
      description: newExpense.description,
    };

    setExpenses((currentExpenses) => [
      expense,
      ...currentExpenses,
    ]);

    setNewExpense({
      name: "",
      category: "Development",
      amount: "",
      date: "",
      description: "",
    });

    setShowModal(false);
  };

  const deleteExpense = (id) => {
    setExpenses((currentExpenses) =>
      currentExpenses.filter(
        (expense) => expense.id !== id
      )
    );
  };

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Header */}

        <div className="flex flex-col gap-5 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex min-w-0 items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50">

              <Wallet
                size={20}
                className="text-emerald-600"
              />

            </div>

            <div className="min-w-0">

              <h2 className="text-lg font-semibold text-slate-900">
                Project Budget Management
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track project expenses and budget utilization for{" "}
                {projectName}
              </p>

            </div>

          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
          >

            <Plus size={18} />

            Add Expense

          </button>

        </div>


        {/* Budget Summary */}

        <div className="grid border-b border-slate-100 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total Budget */}

          <div className="border-b border-slate-100 px-6 py-5 sm:border-r xl:border-b-0">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Total Budget
            </p>

            <div className="mt-2 flex items-center gap-2">

              <IndianRupee
                size={18}
                className="text-violet-600"
              />

              <p className="text-xl font-semibold text-slate-900">
                {formatCurrency(totalBudget)}
              </p>

            </div>

          </div>


          {/* Amount Spent */}

          <div className="border-b border-slate-100 px-6 py-5 xl:border-b-0 xl:border-r">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Amount Spent
            </p>

            <p className="mt-2 text-xl font-semibold text-rose-600">
              {formatCurrency(totalSpent)}
            </p>

          </div>


          {/* Remaining */}

          <div className="border-b border-slate-100 px-6 py-5 sm:border-r sm:border-b-0">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Remaining Budget
            </p>

            <p className="mt-2 text-xl font-semibold text-emerald-600">
              {formatCurrency(
                Math.max(remainingBudget, 0)
              )}
            </p>

          </div>


          {/* Utilization */}

          <div className="px-6 py-5">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Budget Utilization
            </p>

            <p className={`mt-2 text-xl font-semibold ${budgetStatus.color}`}>
              {utilization}%
            </p>

          </div>

        </div>


        {/* Budget Progress */}

        <div className="border-b border-slate-100 px-6 py-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

            <div>

              <div className="flex items-center gap-2">

                <TrendingUp
                  size={18}
                  className="text-violet-600"
                />

                <h3 className="text-sm font-semibold text-slate-800">
                  Budget Utilization
                </h3>

              </div>

              <p className="mt-2 text-sm text-slate-500">
                {formatCurrency(totalSpent)} spent out of{" "}
                {formatCurrency(totalBudget)}
              </p>

            </div>


            <div
              className={`flex w-fit items-center gap-2 rounded-lg border px-3 py-2 ${budgetStatus.bg} ${budgetStatus.border}`}
            >

              {budgetStatus.label === "Healthy" ? (

                <CheckCircle2
                  size={16}
                  className={budgetStatus.color}
                />

              ) : (

                <AlertTriangle
                  size={16}
                  className={budgetStatus.color}
                />

              )}

              <span
                className={`text-xs font-semibold ${budgetStatus.color}`}
              >
                {budgetStatus.label}
              </span>

            </div>

          </div>


          <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-slate-100">

            <div
              className={`h-full rounded-full transition-all duration-500 ${budgetStatus.progress}`}
              style={{
                width: `${utilization}%`,
              }}
            />

          </div>


          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">

            <span>0%</span>

            <span className="font-semibold text-slate-600">
              {utilization}% Used
            </span>

            <span>100%</span>

          </div>

        </div>


        {/* Budget Alert */}

        {utilization >= 65 && (

          <div className="border-b border-slate-100 px-6 py-5">

            <div
              className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${budgetStatus.bg} ${budgetStatus.border}`}
            >

              <AlertTriangle
                size={20}
                className={`shrink-0 ${budgetStatus.color}`}
              />

              <div>

                <p
                  className={`text-sm font-semibold ${budgetStatus.color}`}
                >
                  Budget Alert
                </p>

                <p className="mt-1 text-sm text-slate-600">

                  Project budget utilization has reached{" "}
                  <span className="font-semibold">
                    {utilization}%
                  </span>
                  . Monitor upcoming expenses carefully.

                </p>

              </div>

            </div>

          </div>

        )}


        {/* Category Breakdown */}

        <div className="border-b border-slate-100 px-6 py-6">

          <div className="flex items-center gap-2">

            <ReceiptText
              size={18}
              className="text-violet-600"
            />

            <div>

              <h3 className="text-sm font-semibold text-slate-800">
                Expense Categories
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Category-wise budget allocation and spending.
              </p>

            </div>

          </div>


          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">

            {categories.map((category) => {

              const allocated =
                categoryBudgets[category];

              const spent =
                getCategorySpent(category);

              const remaining =
                allocated - spent;

              const percentage =
                Math.min(
                  Math.round(
                    (spent / allocated) * 100
                  ),
                  100
                );

              let progressColor =
                "bg-emerald-500";

              if (percentage >= 85) {
                progressColor = "bg-rose-500";
              } else if (percentage >= 65) {
                progressColor = "bg-amber-500";
              }

              return (

                <div
                  key={category}
                  className="rounded-xl border border-slate-200 p-5"
                >

                  <div className="flex items-center justify-between gap-3">

                    <h4 className="text-sm font-semibold text-slate-800">
                      {category}
                    </h4>

                    <span className="text-xs font-semibold text-slate-500">
                      {percentage}%
                    </span>

                  </div>


                  <div className="mt-4 space-y-2 text-sm">

                    <div className="flex justify-between gap-3">

                      <span className="text-slate-400">
                        Allocated
                      </span>

                      <span className="font-medium text-slate-700">
                        {formatCurrency(allocated)}
                      </span>

                    </div>


                    <div className="flex justify-between gap-3">

                      <span className="text-slate-400">
                        Spent
                      </span>

                      <span className="font-medium text-slate-700">
                        {formatCurrency(spent)}
                      </span>

                    </div>


                    <div className="flex justify-between gap-3">

                      <span className="text-slate-400">
                        Remaining
                      </span>

                      <span
                        className={`font-medium ${
                          remaining < 0
                            ? "text-rose-600"
                            : "text-emerald-600"
                        }`}
                      >
                        {formatCurrency(
                          Math.max(remaining, 0)
                        )}
                      </span>

                    </div>

                  </div>


                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">

                    <div
                      className={`h-full rounded-full ${progressColor}`}
                      style={{
                        width: `${percentage}%`,
                      }}
                    />

                  </div>

                </div>

              );

            })}

          </div>

        </div>


        {/* Recent Expenses */}

        <div>

          <div className="px-6 py-6">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <h3 className="text-sm font-semibold text-slate-800">
                  Recent Expenses
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Latest financial activity for this project.
                </p>

              </div>


              <span className="text-xs font-medium text-slate-400">
                {expenses.length} Expenses
              </span>

            </div>

          </div>


          <div className="divide-y divide-slate-100">

            {expenses.length > 0 ? (

              expenses.map((expense) => (

                <div
                  key={expense.id}
                  className="grid grid-cols-1 gap-4 px-6 py-5 transition hover:bg-slate-50 md:grid-cols-[minmax(0,1.5fr)_minmax(130px,0.7fr)_minmax(130px,0.7fr)_40px] md:items-center"
                >

                  {/* Expense Information */}

                  <div className="min-w-0">

                    <h4 className="truncate text-sm font-semibold text-slate-800">
                      {expense.name}
                    </h4>

                    <p className="mt-1 truncate text-xs text-slate-400">
                      {expense.description ||
                        "Project expense"}
                    </p>

                  </div>


                  {/* Category */}

                  <div>

                    <span className="inline-flex rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">

                      {expense.category}

                    </span>

                  </div>


                  {/* Amount and Date */}

                  <div>

                    <p className="text-sm font-semibold text-slate-800">
                      {formatCurrency(expense.amount)}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">

                      <CalendarDays size={13} />

                      {new Date(
                        expense.date
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}

                    </div>

                  </div>


                  {/* Delete */}

                  <button
                    onClick={() =>
                      deleteExpense(expense.id)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    title="Delete expense"
                  >

                    <Trash2 size={17} />

                  </button>

                </div>

              ))

            ) : (

              <div className="px-6 py-12 text-center">

                <Wallet
                  size={35}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 text-sm font-medium text-slate-600">
                  No expenses added yet
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Add your first project expense to start
                  tracking the budget.
                </p>

              </div>

            )}

          </div>

        </div>

      </section>


      {/* Add Expense Modal */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>

                <h2 className="text-lg font-semibold text-slate-900">
                  Add Project Expense
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Record a new project expense.
                </p>

              </div>


              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >

                <X size={19} />

              </button>

            </div>


            {/* Form */}

            <form
              onSubmit={handleAddExpense}
              className="space-y-5 px-6 py-6"
            >

              {/* Expense Name */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Expense Name
                </label>

                <input
                  type="text"
                  value={newExpense.name}
                  onChange={(event) =>
                    setNewExpense({
                      ...newExpense,
                      name: event.target.value,
                    })
                  }
                  placeholder="Enter expense name"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Category */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Category
                </label>

                <select
                  value={newExpense.category}
                  onChange={(event) =>
                    setNewExpense({
                      ...newExpense,
                      category: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                >

                  {categories.map((category) => (

                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>

                  ))}

                </select>

              </div>


              {/* Amount */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Amount (₹)
                </label>

                <input
                  type="number"
                  min="1"
                  value={newExpense.amount}
                  onChange={(event) =>
                    setNewExpense({
                      ...newExpense,
                      amount: event.target.value,
                    })
                  }
                  placeholder="Enter amount"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Date */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Expense Date
                </label>

                <input
                  type="date"
                  value={newExpense.date}
                  onChange={(event) =>
                    setNewExpense({
                      ...newExpense,
                      date: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Description */}

              <div>

                <label className="text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  rows="3"
                  value={newExpense.description}
                  onChange={(event) =>
                    setNewExpense({
                      ...newExpense,
                      description: event.target.value,
                    })
                  }
                  placeholder="Add a short description..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />

              </div>


              {/* Actions */}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >

                  Cancel

                </button>


                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >

                  <Plus size={17} />

                  Add Expense

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </>
  );
};

export default BudgetManagement;