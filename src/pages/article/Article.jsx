import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import MyNavbar from "../../components/navbar/MyNavbar"
import { Container, Row , Col, Button } from "react-bootstrap"
import './Article.css';
import { BsPencilSquare } from "react-icons/bs"
import { BiTimeFive, BiCategoryAlt } from "react-icons/bi"
import {MdDelete,  MdOutlineEditCalendar } from "react-icons/md";
import Swal from "sweetalert2"

function Article () {


    const articleId = useParams().articleId
    const [articleData , setArticleData] = useState({})
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`http://localhost/react/api/articles/?id=${articleId}`)
        .then(response => setArticleData(response.data.data[0]))
    },[])


   const deleteArticleHandler = (articleId) =>{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
    axios.delete(`http://localhost/react/api/articles/?id=${articleId}`)
    navigate('/')
  }
});
    
   }

    
    return(
        <>
        <MyNavbar/>
        <Container>
           <Row>
             <Col lg={4}>
              <div className="articleCardContainer">
               
                <div className="cardHeader">
                    <img src={articleData.image} />
                    <h4>{articleData.title}</h4>
                </div>

                <div className="cardBody">
                    <p>
                        <BsPencilSquare size='20px' />
                        Writer: <b>{articleData.writer}</b>
                    </p>
                    <p>
                        <BiTimeFive size='20px' />
                        Reading Time: <b>{articleData.readingTime} min</b>
                    </p>
                    <p>
                        <BiCategoryAlt size='20px' />
                        Category: <b>{articleData.category}</b>
                    </p>
                </div>

                <div className="cardFooter">
                    <Button onClick={()=> deleteArticleHandler(articleId)} variant="outline-danger"><MdDelete size='25px' />delete article</Button>
                   <Link to={`/edit-article/${articleId}`}>
                     <Button variant="outline-primary"><MdOutlineEditCalendar size='25px'/> edit article</Button>
                   </Link>
                </div>
              </div>
             </Col>

             <Col lg={8}>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
                 <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
                 <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                 Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley of 
                type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
               It was popularised in the 1960s with the release of
                Letraset sheets containing Lorem Ipsum passages,
                and more recently with desktop publishing software
                like Aldus PageMaker including versions of Lorem
               Ipsum.</p>
             </Col>
           </Row>
        </Container>
        </>
    )
}

export default Article