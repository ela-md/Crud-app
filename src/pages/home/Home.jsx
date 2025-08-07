import { Container,Row,Col } from "react-bootstrap"
import MyNavbar from "../../components/navbar/MyNavbar"
import ArticleItem from "../../components/article/ArticleItem"
import './Home.css'
import { useEffect, useState } from "react"
import axios from "axios"
import Footer from "../../components/footer/Footer"

function Home () {

    const [articles , setArticle] = useState([]);

    useEffect(() => {
        axios
        .get("http://localhost:9000/articles")
        .then((response) => setArticle(response.data)
        );
    }, []);

    return(
        <>
        <MyNavbar/>
        <Container>
            <h1>List Of Articles</h1>
            <Row className="row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 ">
               {articles.map((article)=> (
                <Col key={article.id}>
                    <ArticleItem {...article}/>
                </Col>
               ))}
            </Row>
        </Container>

        <Footer/>
       
        </>
    )
}

export default Home