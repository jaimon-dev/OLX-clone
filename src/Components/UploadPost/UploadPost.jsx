import React, { useState } from 'react';
// import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, auth } from '../../Firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './upload.css';
import { useNavigate } from 'react-router-dom';

function UploadPost() {

  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLacation] = useState('');
  const [description, setDescription] = useState('');


  const uploadImageToCloudinary = async () => {
    const formData = new FormData();
    formData.append('file', image);

    formData.append(
      "upload_preset",
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
    );
    const clound_name = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const cloud_preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
    console.log(cloud_preset)
    console.log(clound_name)
    console.log(image)
    const response = await fetch(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData
      });

    if (response.ok) {
      console.log('image upload successfully to the cloudinary plateform');
    }

    const data = await response.json();
    console.log('cloudinary response', data);
    return data.secure_url;
  }

  const handleSubmission = async (e) => {
    e.preventDefault();
    try {
      if (!image || !title || !category || !price || !location || !description) {
        console.log("all fields are required");
        return;
      }

      if (!auth.currentUser) {
        console.log("please login first");
        return;
      }

      const imageUri = await uploadImageToCloudinary();
      // const imageRef = ref(
      //   storage,
      //   `products/${auth.currentUser.uid}/${image.name}`
      // )

      // await uploadBytes(imageRef, image);
      // const imageUrl = await getDownloadURL(imageRef);

      await addDoc(collection(db, 'products'), {
        title: title,
        price: price,
        category: category,
        description: description,
        location: location,
        imageUrl: imageUri,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp()
      })

      console.log("Product Updated Successfully");

      navigate('/', { replace: true });
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div className="upload-page">

      <div className="upload-card">

        <div className="form-header">
          <h1>Post Your Ad</h1>
          <p>Sell your product quickly and easily</p>
        </div>

        <div className="form-section">

          <div className="field-group">
            <label>Ad Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="field"
              placeholder="Enter a title for your ad"
            />
          </div>

          <div className="field-group">
            <label>Category</label>

            <select value={category} onChange={(e) => setCategory(e.target.value)} className="field">
              <option value="">Select a category</option>
              <option value="mobile">Mobiles</option>
              <option value="electronics">Electronics</option>
              <option value="vehicles">Vehicles</option>
              <option value="property">Property</option>
              <option value="furniture">Furniture</option>
              <option value="fashion">Fashion</option>
              <option value="jobs">Jobs</option>
              <option value="others">Others</option>
            </select>
          </div>

          <div className="field-row">

            <div className="field-group">
              <label>Price</label>

              <div className="price-input">
                <span>₹</span>

                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  type="number"
                  className="field"
                  placeholder="Enter price"
                />
              </div>
            </div>

            <div className="field-group">
              <label>Location</label>

              <input
                value={location}
                onChange={(e) => setLacation(e.target.value)}
                type="text"
                className="field"
                placeholder="Enter location"
              />
            </div>

          </div>

          <div className="field-group">
            <label>Description</label>

            <textarea value={description} onChange={(e) => setDescription(e.target.value)}
              className="field description"
              placeholder="Describe your product..."
            ></textarea>

            <small>
              Add details like condition, age, features, etc.
            </small>
          </div>

          <div className="field-group">
            <label>Photos</label>

            <label className="upload-box">

              {image ? (
                <img
                  src={image}
                  alt="Preview"
                  className="image-preview"
                />
              ) : (
                <>
                  <div className="upload-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M4 16v1a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-1" />
                      <path d="M7 9l5-5 5 5" />
                      <path d="M12 4v12" />
                    </svg>
                  </div>

                  <p>Click to upload an image</p>

                  <span>
                    PNG, JPG or SVG • Max 5MB
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/png, image/jpeg, image/svg+xml"
                onChange={(e) => setImage(e.target.files[0])}
                hidden
              />

            </label>
          </div>

          <button onClick={handleSubmission} type='submit' className="post-btn">
            Post Your Ad
          </button>

        </div>

        <p className="terms">
          By posting this ad, you agree to our terms and conditions.
        </p>

      </div>

    </div>
  );
}

export default UploadPost;