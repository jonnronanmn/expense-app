import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom"; // for redirecting to login
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Spinner,
} from "react-bootstrap";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";
import "../App.css";

const API_URL = process.env.REACT_APP_API_URL;

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const notyfRef = useRef(null);
  if (!notyfRef.current) notyfRef.current = new Notyf();
  const notyf = notyfRef.current;

  const [expenses, setExpenses] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showModal, setShowModal] = useState(false);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const EXPENSES_PER_PAGE = 4;

  const fetchExpenses = useCallback(async () => {
    if (!token) return; // don't fetch if not logged in
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/expense`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setExpenses(data);
      else notyf.error(data.error || "Failed to fetch expenses");
    } catch (err) {
      console.error(err);
      notyf.error("Server error");
    } finally {
      setLoading(false);
    }
  }, [token, notyf]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const expensesForDate = expenses.filter(
    (exp) => new Date(exp.date).toDateString() === selectedDate.toDateString()
  );

  const indexOfLast = currentPage * EXPENSES_PER_PAGE;
  const indexOfFirst = indexOfLast - EXPENSES_PER_PAGE;
  const currentExpenses = expensesForDate.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(expensesForDate.length / EXPENSES_PER_PAGE);

  const nextPage = () =>
    currentPage < totalPages && setCurrentPage((p) => p + 1);
  const previousPage = () => currentPage > 1 && setCurrentPage((p) => p - 1);

  const monthlyTotal = expenses
    .filter(
      (exp) =>
        new Date(exp.date).getMonth() === selectedDate.getMonth() &&
        new Date(exp.date).getFullYear() === selectedDate.getFullYear()
    )
    .reduce((sum, exp) => sum + Number(exp.amount), 0);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!token) {
      navigate("/login"); // redirect if not logged in
      return;
    }

    setLoading(true);

    try {
      const dateISO = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate()
      ).toISOString();

      const res = await fetch(`${API_URL}/expense`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: description,
          amount: Number(amount),
          category,
          date: dateISO,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        notyf.success("Expense added");
        setDescription("");
        setAmount("");
        setCategory("");
        setShowModal(false);
        fetchExpenses();
      } else {
        notyf.error(data.error || "Failed to add expense");
      }
    } catch (err) {
      console.error(err);
      notyf.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!token) {
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/expense/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        notyf.success("Expense deleted");
        fetchExpenses();
      } else {
        const data = await res.json();
        notyf.error(data.error || "Failed to delete expense");
      }
    } catch (err) {
      console.error(err);
      notyf.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  const tileContent = ({ date, view }) => {
    if (view !== "month") return null;
    const dateStr = date.toDateString();
    const total = expenses
      .filter((exp) => new Date(exp.date).toDateString() === dateStr)
      .reduce((sum, exp) => sum + Number(exp.amount), 0);
    return total > 0 ? (
      <div className="calendar-expense-total">₱{total}</div>
    ) : null;
  };

  return (
    <Container className="mt-4">
      <Row>
        <Col md={12}>
          <Calendar
            onChange={(d) => {
              if (!token) {
                navigate("/login"); // redirect only on interaction
                return;
              }
              setSelectedDate(d);
              setCurrentPage(1);
            }}
            value={selectedDate}
            tileContent={tileContent}
            prevLabel="◀"
            nextLabel="▶"
            showNeighboringMonth={false}
          />
        </Col>
      </Row>

      <div className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3 flex-column flex-md-row">
          <h5 className="m-0 mb-2 mb-md-0">
            Expenses for {selectedDate.toDateString()}
            <span className="text-muted" style={{ fontSize: "0.85rem" }}>
              {" "}
              | Monthly Total: ₱{monthlyTotal}
            </span>
          </h5>
          <Button
            onClick={() => (!token ? navigate("/login") : setShowModal(true))}
            disabled={loading}
          >
            Add Expense
          </Button>
        </div>

        <Card className="p-3 shadow-sm" style={{ minHeight: "360px" }}>
          {loading ? (
            <div className="d-flex justify-content-center mt-4">
              <Spinner animation="border" />
            </div>
          ) : currentExpenses.length === 0 ? (
            <p className="text-muted">No expenses for this date.</p>
          ) : (
            currentExpenses.map((exp) => (
              <Card
                key={exp._id}
                className="mb-2 p-2 shadow-sm border"
                style={{ borderRadius: "12px" }}
              >
                <Card.Body className="d-flex justify-content-between align-items-center py-2">
                  <div>
                    <strong>{exp.title}</strong> - ₱{exp.amount}{" "}
                    {exp.category && <span>({exp.category})</span>}
                  </div>
                  <div className="ms-auto">
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleDelete(exp._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))
          )}

          {expensesForDate.length > 0 && (
            <div className="d-flex justify-content-between mt-3">
              <Button
                variant="secondary"
                disabled={currentPage === 1}
                onClick={previousPage}
              >
                Previous
              </Button>

              <div>
                Page {currentPage} of {totalPages}
              </div>

              <Button
                variant="secondary"
                disabled={currentPage === totalPages}
                onClick={nextPage}
              >
                Next
              </Button>
            </div>
          )}
        </Card>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Expense</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddExpense}>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category (optional)</Form.Label>
              <Form.Control
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </Form.Group>

            <Button type="submit" disabled={loading} className="w-100">
              {loading ? "Processing..." : "Add Expense"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}
