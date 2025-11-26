import type { HeadFC, PageProps } from "gatsby";
// biome-ignore lint/style/useImportType: <explanation>
import React from "react";
import Layout from "../components/layout";
import {
	blogPostDate,
	blogPostExcerpt,
	blogPostTitle,
} from "../components/layout.module.css";
import Seo from "../components/seo";

/**
 * About page component with Overreacted-inspired design.
 */
const AboutPage = (): JSX.Element => {
	return (
		<Layout pageTitle="">
			<h1
				className={blogPostTitle}
				style={{ fontSize: "2.5rem", marginBottom: "1.5rem" }}
			>
				About Me
			</h1>

			<div className={blogPostExcerpt} style={{ marginBottom: "2rem" }}>
				Hi! I'm Ricardo — a Senior QA Automation/SDET consultant with over five
				years of experience helping teams deliver stable, high-quality software.
				I focus on building robust test automation frameworks, improving CI/CD
				pipelines, and driving quality practices that actually support fast
				product delivery.
			</div>

			<div className={blogPostExcerpt} style={{ marginBottom: "2rem" }}>
				Outside of tech, I help my girlfriend with her beauty and skincare
				business, <strong>Nani's Essentials</strong>, where I contribute on the
				accounting, innovation, and IT side. She's the entrepreneur; I'm the
				behind-the-scenes problem-solver who enjoys supporting her journey.
			</div>

			<div className={blogPostExcerpt} style={{ marginBottom: "2rem" }}>
				This blog is where I share what I've learned across both worlds —
				software, testing, career growth, and the personal experiences that
				shape it all. Thanks for reading!
			</div>

			<div className={blogPostExcerpt} style={{ marginBottom: "2.5rem" }}>
				<strong>A bit more about me:</strong>
				<ul
					style={{
						margin: "0.5rem 0 0 1.5rem",
						color: "#cfcfcf",
						fontSize: "1.1rem",
					}}
				>
					<li>
						I have one cat, and my girlfriend has one as well — they keep us
						entertained
					</li>
					<li>
						I watch quite a few animes and have been reading a lot of books
						lately
					</li>
					<li>I'm passionate about financial literacy and personal growth</li>
				</ul>
			</div>

			<div className={blogPostExcerpt}>
				<strong>Get in Touch:</strong> Want to connect? Feel free to reach out
				at{" "}
				<a
					href="mailto:hi@rcastaneda.dev"
					style={{ color: "#ffa7c4", textDecoration: "none" }}
				>
					hi@rcastaneda.dev
				</a>
			</div>

			<div
				className={blogPostExcerpt}
				style={{ marginTop: "2.5rem", fontSize: "0.95rem", opacity: 0.8 }}
			>
				<strong>Credits:</strong> This blog's design was inspired by{" "}
				<a
					href="https://overreacted.io/"
					target="_blank"
					rel="noopener noreferrer"
					style={{ color: "#ffa7c4", textDecoration: "none" }}
				>
					Dan Abramov's Overreacted
				</a>
			</div>
		</Layout>
	);
};

export const Head: HeadFC = () => <Seo title="About Us" />;
export default AboutPage;
