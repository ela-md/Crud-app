import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import MyNavbar from "../../components/navbar/MyNavbar";
import "./AddArticle.css";
import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";

function AddArticle() {
  const [formData, setFormData] = useState({});

  const formHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetFormData = () => {
    setFormData({
      title: '',
      description: '',
      image: '',
      writer: '',
      category: '',
      readingTime: '',
    });
  };

  const addArticleHandler = () => {
    axios
      .post("http://localhost:9000/articles", formData)
      .then((response) => {
        if (response.status === 201) {
          Swal.fire({
            title: "new article has succesfully added",
            timer: 1500,
            timerProgressBar: true,
            showConfirmButton: false,
          });
        }
      })
      .catch((error) => {
        Swal.fire({
          title: "article does not exist",
          timer: 1500,
          icon: "error",
          timerProgressBar: true,
          showConfirmButton: false,
        });
      });

    resetFormData();
  };

  return (
    <>
      <MyNavbar />
      <div className="formContainer">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={formData.title}
              name="title"
              onChange={formHandler}
              type="text"
              placeholder="enter the article title"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              value={formData.description}
              name="description"
              onChange={formHandler}
              type="text"
              placeholder="enter the description"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Writer</Form.Label>
            <Form.Control
              value={formData.writer}
              name="writer"
              onChange={formHandler}
              type="text"
              placeholder="enter the writer"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              value={formData.category}
              name="Category"
              onChange={formHandler}
              type="text"
              placeholder="enter the subject"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image</Form.Label>
            <Form.Control
              value={formData.image}
              name="image"
              onChange={formHandler}
              type="text"
              placeholder="place the image"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Reading Time</Form.Label>
            <Form.Control
              value={formData.readingTime}
              name="readingTime"
              onChange={formHandler}
              type="number"
              placeholder="enter the reading time"
            />
          </Form.Group>

          <Button onClick={addArticleHandler} variant="primary" type="button">
            add article
          </Button>
        </Form>
      </div>
    </>
  );
}

export default AddArticle;
