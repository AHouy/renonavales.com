import * as React from "react";
import { Col, Row, Carousel, Modal } from "react-bootstrap";

const CarouselWidget = ({ title, images }) => {
  return (
    <Carousel interval={null}>
      {images.map(({ image }, i) => (
        <Carousel.Item key={i}>
          <img className="d-block w-100" src={image} alt={title} />
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

const ModalDialog = ({ children }) => {
  return children;
};

const ModalWidget = ({ images, show, onHide }) => {
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      dialogAs={ModalDialog}
    >
      <CarouselWidget images={images} />
    </Modal>
  );
};

const GalleryLightbox = ({ frontmatter }) => {
  const [modalShow, setModalShow] = React.useState(false);
  const carousels = frontmatter.carousels;

  return carousels.map((carousel, i) => (
    <div className="mb-3">
      <h4>{carousel.title}</h4>
      <p>{carousel.description}</p>
      <ModalWidget
        show={modalShow}
        onHide={() => setModalShow(false)}
        images={carousel.images}
      />
      {carousel.images.map(({ image }, i) => (
        <img
          className="d-block w-100"
          src={image}
          alt={carousel.title}
          onClick={() => setModalShow(true)}
        />
      ))}
    </div>
  ));
};

export default GalleryLightbox;
