import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Product from "../components/Product";


const Products = () => {

    const [products, setProducts] = useState([]);
       useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('/api/products');
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchProducts();
    }, []);
   
  return (
    <Container className="my-4">
      <Row>
        {products.map((product) => (
          <Col key={product._id} sm={12} md={6} lg={4} xl={3} className="mb-4" >
            <Product product={product} />
          </Col>
        ))}
      </Row> 
    </Container>
  );
};

export default Products;
