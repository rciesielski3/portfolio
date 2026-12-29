import { PUBLIC_URL } from '../../config/publicUrl';
import React from 'react';

import Modal from '../../components/Modal';

// Cards show small thumbnails (built by `npm run thumbs`); the preview loads the full image.
export const thumbnailFor = (image) => (image.endsWith('.webp') ? image.replace('images/', 'images/thumbs/') : image);

const CertificationCard = ({ course }) => {
  const [showModal, setShowModal] = React.useState(false);

  const imageUrl = `${PUBLIC_URL}/${course.image}`;

  return (
    <div className="certification-course-card">
      <div className="course-image-container">
        <img
          src={`${PUBLIC_URL}/${thumbnailFor(course.image)}`}
          alt={course.title}
          loading="lazy"
          decoding="async"
          onClick={() => setShowModal(true)}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <h3 className="course-title">{course.title}</h3>
      {showModal && (
        <Modal show={showModal} onClose={() => setShowModal(false)} title={course.title}>
          <img src={imageUrl} alt={course.title} />
        </Modal>
      )}
    </div>
  );
};

export default CertificationCard;
