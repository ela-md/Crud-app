
import { MdAccessTime } from "react-icons/md";
import { TiArrowRightThick } from "react-icons/ti";
import Card from 'react-bootstrap/Card';
import './ArticleItem.css'
import { Link } from "react-router-dom";


function ArticleItem ({id,image,title,description,writer,category,readingTime}) {

    return(
        
 <Card >
      <Card.Img variant="top" src={image} />
      <Card.Body>
        <Card.Title className="py-2">{title}</Card.Title>
        <Card.Text>
         {description}
        </Card.Text>
        <Link to={`/article/${id}`}>
        <span className="read-more"> 
          <span>Continue</span>
          <TiArrowRightThick size='25px' />
        </span>
        </Link>
      </Card.Body>
      <Card.Footer className='d-flex justify-content-between align-item-center'>
        <span>writer: {writer}</span>
        <span><MdAccessTime /> {readingTime} min</span>
      </Card.Footer>
    </Card>
        
        
    )
}

export default ArticleItem