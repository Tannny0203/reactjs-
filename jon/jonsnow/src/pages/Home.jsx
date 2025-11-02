import React from 'react'
import "./Home.css"
import {Link} from 'react-router-dom'


export default function Home() {
  return (
   
    <div className='page-container'>
      <section className="section1">
        <article>
          <h1>Your Business</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia
            veniam vel quo reiciendis quibusdam hic, sed doloremque laborum neque
            quae magnam quas, quaerat sunt et distinctio voluptas.
          </p>
          <Link to = '/about'><input className='bete' type="button" value="About" /></Link>
        </article>
      </section>

      <section className="section2">
        <div className="div1">
          <img src="img/Cyberpunk Phone Wallpapers HD Free Download.jpg" alt="" />
        </div>
        <div className="div2">
          <h1>About</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
            earum quisquam ea, asperiores inventore, aspernatur ipsum deleniti
            repellat excepturi placeat. Adipisci inventore quod dignissimos quo
            sapiente culpa animi iusto voluptatem temporibus tenetur enim
            numquam cumque perspiciatis.
          </p>
        </div>
      </section>

      <section className="section3">
        <article>
          <h1>Lorem ipsum dolor sit amet consectetur.</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum,
            animi dignissimos? Voluptate eveniet quo cumque? Recusandae neque
            ratione dignissimos explicabo amet mollitia nemo vero similique vitae
            odit maxime.
          </p>
          <input className="button1" type="button" value="Button" />
          <input className="button2" type="button" value="Details" />
        </article>
      </section>

      <section className="section4">
        <article className="s4a1">
          <h1>Our Advantages</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati
            rerum quod officia quam aut, praesentium possimus iste.
          </p>
        </article>

        <div className="advantages">
          <div className="advantage">
            <img src="img/lock.png" alt="lock" />
            <h1>Trust</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Id
              provident nostrum facere officia similique.
            </p>
          </div>
          <div className="advantage">
            <img src="img/cup.png" alt="cup" />
            <h1>Quality</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Id
              aliquid nostrum facere officia similique.
            </p>
          </div>
          <div className="advantage">
            <img src="img/gear.png" alt="gear" />
            <h1>Flexibility</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt
              delectus nostrum facere officia similique.
            </p>
          </div>
        </div>
      </section>

      <section className="section5">
        <h1>Our Projects</h1>
        <div className="gallery">
          <img src="img/Exterior view of icon apartments _ Premium AI-generated image.jpg" alt="img1" />
          <img src="img/download (9).jpg" alt="img2" />
          <img src="img/download (8).jpg" alt="img3" />
          <img src="img/download (7).jpg" alt="img4" />
          <img src="img/download (6).jpg" alt="img5" />
          <img src="img/download (5).jpg" alt="img6" />
          <img src="img/download (11).jpg" alt="img7" />
          <img src="img/download (10).jpg" alt="img8" />
        </div>
      </section>

      <section className="section6">
        <img src="img/9027115_rocket_launch_thin_icon.png" alt="rocket" />
        <h1>Call To Action Section</h1>
        <br />
        <p>
          Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor, sit amet
          consectetur adipisicing.
        </p>
        <Link to = '/conntact'><input type="button" value="Contact us" /></Link>
      </section>

      <section className="section7">
        <article>
          <h1>Contact</h1>
          <div className="contact-item">
            <img src="img/352521_location_on_icon.png" alt="location" />
            <p>Dhakta Khanda village, House no.94</p>
          </div>
          <div className="contact-item">
            <img src="img/3643779_clock_hour_ticker_time_times_icon.png" alt="time" />
            <p>10:00am - 5:00pm (Mon-Fri)</p>
          </div>
          <div className="contact-item">
            <img src="img/3669395_call_ic_icon.png" alt="phone" />
            <p>(+91)-9321661002</p>
          </div>
          <div className="contact-item">
            <img src="img/1564504_email_letter_mail_message_icon.png" alt="email" />
            <p>tanmaypatil156@gmail.com</p>
          </div>
        </article>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.377605182106!2d73.10038607524855!3d19.00307548218663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e83a81e7750b%3A0x2f33a3d9ef575917!2sDhakta%20Khanda%2C%20Khanda%20Colony%2C%20Panvel%2C%20Navi%20Mumbai%2C%20Maharashtra%20410206!5e0!3m2!1sen!2sin!4v1756041876417!5m2!1sen!2sin"
          width="600"
          height="350"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </section>
    </div>
 
  )
}
