import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const Contact = () => (
  <div>
    Contact Component
    <ul>
      <li>
        <Link to="contact1">Contact1</Link>
      </li>
      <li>
        <Link to="contact2">Contact2</Link>
      </li>
    </ul>
    <Outlet></Outlet>
  </div>
);
export default Contact;
