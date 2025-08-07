import MyNavbar from "../../components/navbar/MyNavbar";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <MyNavbar />
      <div
        className="modal show"
        style={{ display: "block", position: "initial" }}
      >
        <Modal.Dialog>
          <Modal.Header>
            <Modal.Title>About Us</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Harum
              quas corporis eligendi labore quod quam? Quod voluptatum,
              repudiandae dolorum culpa debitis ullam repellat reprehenderit
              eius ipsum hic, similique velit incidunt. Impedit asperiores
              voluptatibus illo soluta dolorem assumenda animi praesentium
              beatae ducimus veniam. Modi numquam nam dignissimos vel!
              Necessitatibus, praesentium sequi, accusantium inventore, quod
              aspernatur ratione quae voluptates harum molestias repellendus.
            </p>
          </Modal.Body>

          <Modal.Footer>
            <Link to="/">
              <Button variant="primary">back to home</Button>
            </Link>
          </Modal.Footer>
        </Modal.Dialog>
      </div>
    </>
  );
}

export default About;
