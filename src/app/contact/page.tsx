import { GithubIconPixelated, LinkedinIconPixelated } from "@/icons";
import Github from "../../components/github";
import Linkedin from "../../components/linkedin";

export default function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <div className="contact">
        <h4>
          If you would like to reach out to me, please fill out the form below and I will get back to you as soon as possible!
        </h4>
        <div className="socials">
          <a href="https://www.linkedin.com/in/erin-ballinger/" target="_blank">
            <LinkedinIconPixelated
            />{" "}
            <p style={{ fontFamily: "ft88" }}>LinkedIn</p>
          </a>
          <span>|</span>
          <a href="https://github.com/ApolloCadet" target="_blank">
            <GithubIconPixelated
            />{" "}
            <p style={{ fontFamily: "ft88" }}>Github</p>
          </a>
        </div>
        <form
          target="_blank"
          action="https://formsubmit.co/erin@erinballinger.com"
          method="POST">
          <input type="hidden" name="_url" value="https://erinballinger.com" />
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Full Name"
            required
          />
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Email Address"
            required
          />
          <label htmlFor="message">Message</label>
          <textarea
            placeholder="Your Message"
            className="form-control"
            name="message"
            rows={10}
            required></textarea>
          <button type="submit" className="btn">
            Submit Form
          </button>
        </form>
      </div>
      <p style={{ opacity: 0.8, textAlign: "center", marginTop: "1em" }}>
        or you can email me directly at erin@erinballinger.com
      </p>
    </>
  );
}
