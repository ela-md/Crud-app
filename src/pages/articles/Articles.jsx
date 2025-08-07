import MyNavbar from "../../components/navbar/MyNavbar";
import { useState, useEffect } from "react";
import Footer from "../../components/footer/Footer";
import axios from "axios";
import ArticleItem from "../../components/article/ArticleItem";
import { Col, Container, Row, Form} from "react-bootstrap";
import "./Articles.css";
import Accordion from "react-bootstrap/Accordion";
import { FaSort } from "react-icons/fa";
import { MdCategory } from "react-icons/md";

function Articles() {

  const [articles, setArticle] = useState([]);
  const [sortType, setSortType] = useState('earliest')

  useEffect(() => {
    axios
      .get("http://localhost:9000/articles")
      .then((response) => setArticle(response.data));
  }, []);

  const sortHandler = (e) => {
    setSortType(e.target.id);
    
  }

  return (
    <>
      <MyNavbar />
      <Container>
        <div className="search-section">
          <h1>List Of Articles</h1>
          <div className="search-box">
            <input className="searchInput" type="text" />
            <button className="searchButton">Search</button>
          </div>
        </div>

        <Row>
          <Col className="col-12 col-lg-3 left">
            <Accordion alwaysOpen>
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  <FaSort size="20px" />
                  <b>Sorting</b>
                </Accordion.Header>
                <Accordion.Body>
                  <Form>
                    <Form.Check 
                      type="radio"
                      id="earliest"
                      name="sort"
                      label='earliest'
                      onChange={sortHandler}
                    />
                   
                    <Form.Check 
                      type="radio"
                      id="latest"
                      name="sort"
                      label='latest'
                      onChange={sortHandler}
                    />

                    <Form.Check 
                      type="radio"
                      id="longest"
                      name="sort"
                      label='longest'
                      onChange={sortHandler}
                    />

                    <Form.Check 
                      type="radio"
                      id="shortest"
                      name="sort"
                      label='shortest'
                      onChange={sortHandler}
                    />
                    
                  </Form>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>
                  <MdCategory
                 
                  size="20px"
                 />
                <b>category</b>
              </Accordion.Header>
              <Accordion.Body>category</Accordion.Body>
             </Accordion.Item>
          </Accordion>
        </Col>

        <Col className="col-12 col-lg-9">
          <Row className=" row-cols-1 row-cols-md-2 row-cols-xl-3 ">
             {articles.map((article) => (
              <Col key={article.id}>
                <ArticleItem {...article} />
              </Col>
             ))}
          </Row>
        </Col>
      </Row>
    </Container>

  <Footer />
    </>
  );
}

export default Articles;
