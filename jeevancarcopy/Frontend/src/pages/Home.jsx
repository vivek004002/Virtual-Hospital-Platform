import React, { useRef } from "react";
import Navbar from "./Navbar";
import Header from "../assets/image-1.jpg";
import Pattern2 from "../assets/pattern-2.png";
import Pattern3 from "../assets/pattern-3.png";
import AboutImg1 from "../assets/about-1.jpg";
import AboutImg2 from "../assets/about-2.jpg";
import DepartImg1 from "../assets/department-1.jpg";
import DepartImg2 from "../assets/department-2.jpg";
import DepartImg3 from "../assets/department-3.jpg";
import DepartImg4 from "../assets/department-4.jpg";
import TeamImg1 from "../assets/team-1.jpg";
import TeamImg2 from "../assets/team-2.jpg";
import TeamImg3 from "../assets/team-3.jpg";
import TeamImg4 from "../assets/team-4.jpg";
import Blog1 from "../assets/news-1.jpg";
import Blog2 from "../assets/news-2.jpg";
import Blog3 from "../assets/news-3.jpg";
import Hematology from "../assets/hematology.png";
import Heart from "../assets/heart.png";
import SkinCare from "../assets/skin-care.png";
import Orthopedics from "../assets/orthopedics.png";
import Plus from "../assets/plus.png";
import Mri from "../assets/mri.png";
import ExamTable from "../assets/examining-table.png";
import Dental from "../assets/dental.svg";
import Ultrasound from "../assets/ultrasound.png";
import Telescope from "../assets/telescope.png";
import Modern from "../assets/modern.jpg";
import Stethoscope from "../assets/stethoscope.png";
import Doctor from "../assets/doctor1.png";
import MedicalTeam from "../assets/medical-team.png";
import SurgeryRoom from "../assets/surgery-room.png";
import Envelope from "../assets/envelope.png";
import Footer from "./Footer";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Home = () => {
	const form = useRef();
	const handleSubmit = (e) => {
		e.preventDefault();
		emailjs.sendForm("service_x0fjmkg", "template_468m4bv", form.current, "KDPIDsyBvS9AxD4w3").then(
			(result) => {
				toast.success("Email sent successfully");
				form.current.reset();
			},
			(error) => {
				console.log(error);
			}
		);
	};
	return (
		<div className="font-manrope">
			{/* <Navbar /> */}
			<div
				style={{
					backgroundImage: `url(${Header})`,
				}}
				className=" bg-no-repeat bg-top bg-cover relative py-44 w-full"
			>
				<div className="flex justify-around">
					<div className="px-8 max-w-2xl capitalize mr-20">
						{/* <h1 className="capitalize text-xl sm:text-[27px] mb-5 font-bold  tracking-tight">
              best medical business template
            </h1> */}
						<h2 className="text-6xl sm:text-[75px] mb-8 font-bold text-slate-600 leading-[5.3rem]">
							{/* contact the best <span className="text-red-600">doctor</span> */}
							Empowering Healthcare Anytime, Anywhere
						</h2>
						{/* <h2 className="text-[84px] font-bold leading-[4rem]">best doctor</h2> */}
						<div className="grid sm:grid-cols-2 gap-4 sm:gap-0 mb-8">
							<div className="flex items-center gap-3 text-darkblue ">
								<svg
									fill="#124a94"
									width="20px"
									height="20px"
									viewBox="0 0 200 200"
									data-name="Layer 1"
									id="Layer_1"
									xmlns="http://www.w3.org/2000/svg"
								>
									<title />
									<path d="M177.6,80.43a10,10,0,1,0-19.5,4.5,60.76,60.76,0,0,1-6,44.5c-16.5,28.5-53.5,38.5-82,22-28.5-16-38.5-53-22-81.5s53.5-38.5,82-22a9.86,9.86,0,1,0,10-17c-38.5-22.5-87-9.5-109.5,29a80.19,80.19,0,1,0,147,20.5Zm-109.5,11a10.12,10.12,0,0,0-11,17l40,25a10.08,10.08,0,0,0,5.5,1.5,10.44,10.44,0,0,0,8-4l52.5-67.5c3.5-4.5,2.5-10.5-2-14s-10.5-2.5-14,2l-47,60Z" />
								</svg>
								<p className="text-darkblue font-medium text-lg">Experienced Doctors</p>
							</div>
							<div className="flex items-center gap-3">
								<svg
									fill="#124a94"
									width="20px"
									height="20px"
									viewBox="0 0 200 200"
									data-name="Layer 1"
									id="Layer_1"
									xmlns="http://www.w3.org/2000/svg"
								>
									<title />
									<path d="M177.6,80.43a10,10,0,1,0-19.5,4.5,60.76,60.76,0,0,1-6,44.5c-16.5,28.5-53.5,38.5-82,22-28.5-16-38.5-53-22-81.5s53.5-38.5,82-22a9.86,9.86,0,1,0,10-17c-38.5-22.5-87-9.5-109.5,29a80.19,80.19,0,1,0,147,20.5Zm-109.5,11a10.12,10.12,0,0,0-11,17l40,25a10.08,10.08,0,0,0,5.5,1.5,10.44,10.44,0,0,0,8-4l52.5-67.5c3.5-4.5,2.5-10.5-2-14s-10.5-2.5-14,2l-47,60Z" />
								</svg>
								<p className="text-darkblue font-medium text-lg">Enhanced Treatment</p>
							</div>
							<div className="flex items-center gap-3">
								<svg
									fill="#124a94"
									width="20px"
									height="20px"
									viewBox="0 0 200 200"
									data-name="Layer 1"
									id="Layer_1"
									xmlns="http://www.w3.org/2000/svg"
								>
									<title />
									<path d="M177.6,80.43a10,10,0,1,0-19.5,4.5,60.76,60.76,0,0,1-6,44.5c-16.5,28.5-53.5,38.5-82,22-28.5-16-38.5-53-22-81.5s53.5-38.5,82-22a9.86,9.86,0,1,0,10-17c-38.5-22.5-87-9.5-109.5,29a80.19,80.19,0,1,0,147,20.5Zm-109.5,11a10.12,10.12,0,0,0-11,17l40,25a10.08,10.08,0,0,0,5.5,1.5,10.44,10.44,0,0,0,8-4l52.5-67.5c3.5-4.5,2.5-10.5-2-14s-10.5-2.5-14,2l-47,60Z" />
								</svg>
								<p className="text-darkblue font-medium text-lg"> Top Medical Equipment</p>
							</div>
							<div className="flex items-center gap-3">
								<svg
									fill="#124a94"
									width="20px"
									height="20px"
									viewBox="0 0 200 200"
									data-name="Layer 1"
									id="Layer_1"
									xmlns="http://www.w3.org/2000/svg"
								>
									<title />
									<path d="M177.6,80.43a10,10,0,1,0-19.5,4.5,60.76,60.76,0,0,1-6,44.5c-16.5,28.5-53.5,38.5-82,22-28.5-16-38.5-53-22-81.5s53.5-38.5,82-22a9.86,9.86,0,1,0,10-17c-38.5-22.5-87-9.5-109.5,29a80.19,80.19,0,1,0,147,20.5Zm-109.5,11a10.12,10.12,0,0,0-11,17l40,25a10.08,10.08,0,0,0,5.5,1.5,10.44,10.44,0,0,0,8-4l52.5-67.5c3.5-4.5,2.5-10.5-2-14s-10.5-2.5-14,2l-47,60Z" />
								</svg>
								<p className="text-darkblue font-medium text-lg">24/7 Advance Care</p>
							</div>
						</div>
						<div className="flex gap-8">
							<button
								href="#_"
								class="px-8 py-3 relative  group overflow-hidden font-medium bg-darkblue text-white inline-block"
								onClick={() => {
									const data = document.getElementById("home-contact");
									data.scrollIntoView({ behavior: "smooth", block: "start" });
								}}
							>
								<span class="absolute top-0 left-0 flex w-full h-0 mb-0 transition-all duration-200 ease-out transform translate-y-0 bg-red-600 group-hover:h-full opacity-90"></span>
								<span class="relative group-hover:text-white whitespace-nowrap">Contact with us </span>
							</button>
							<Link to={"/login"}>
								<button
									href="#_"
									class="px-8 py-3 relative  group overflow-hidden font-medium bg-transparent text-red-600 border-2 border-red-600 inline-block"
								>
									<span class="absolute top-0 left-0 flex w-full h-0 mb-0 transition-all duration-200 ease-out transform translate-y-0 bg-red-600 group-hover:h-full opacity-90"></span>
									<span class="relative group-hover:text-white whitespace-nowrap">Login</span>
								</button>{" "}
							</Link>
						</div>
					</div>{" "}
					<div></div>
				</div>
			</div>

			<Footer />
		</div>
	);
};

export default Home;
