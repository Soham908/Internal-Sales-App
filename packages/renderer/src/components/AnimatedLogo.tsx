import { motion, useScroll, useTransform } from "framer-motion";

const AnimatedLogo = () => {
    const { scrollY } = useScroll();

    // 2. For Text (fading out + moving)
    const opacityText = useTransform(scrollY, [0, 800], [1, 0.4]);
    const yText = useTransform(scrollY, [0, 800], [0, -50]);

    // 3. For Images (moving out horizontally + fading)
    // const opacityImages = useTransform(scrollY, [0, 800], [1, 0]);
    // const xImageLeft = useTransform(scrollY, [0, 800], [0, -100]);
    // const xImageRight = useTransform(scrollY, [0, 800], [0, 100]);

    return (
        <section style={{ position: "relative", height: "100vh", textAlign: "center" }}>
            {/* Logo */}
            <AnimatedLogoLogo />

            {/* Text */}
            <motion.h1
                style={{
                    marginTop: 20,
                    paddingTop: '37%',
                    fontSize: "2rem",
                    color: "#333",
                    opacity: opacityText,
                    y: yText,
                }}
            >
                Zeist for your Digital Needs
            </motion.h1>

            {/* Left Image */}
            {/* <motion.img
                src={'https://picsum.photos/405'}
                alt="Left Image"
                style={{
                    position: "absolute",
                    left: 20,
                    top: 0,
                    width: 300,
                    opacity: opacityImages,
                    x: xImageLeft,
                }}
            />

            <motion.img
                src={'https://picsum.photos/401'}
                alt="Left Image"
                style={{
                    position: "absolute",
                    left: 20,
                    top: "40%",
                    width: 300,
                    opacity: opacityImages,
                    x: xImageLeft,
                }}
            /> */}


            {/* Right Image */}
            {/* <motion.img
                src={'https://picsum.photos/402'}
                alt="Right Image"
                style={{
                    position: "absolute",
                    right: 20,
                    top: 0,
                    width: 300,
                    opacity: opacityImages,
                    x: xImageRight,
                }}
            />

            <motion.img
                src={'https://picsum.photos/403'}
                alt="Right Image"
                style={{
                    position: "absolute",
                    right: 20,
                    top: "40%",
                    width: 300,
                    opacity: opacityImages,
                    x: xImageRight,
                }}
            />


            <motion.img
                src={'https://picsum.photos/404'}
                alt="Right Image"
                style={{
                    position: "absolute",
                    right: '40%',
                    top: "50%",
                    width: 300,
                    opacity: opacityImages,
                    x: xImageRight,
                }}
            /> */}


        </section>
    );
};

export default AnimatedLogo;

// components/AnimatedLogo.tsx
import { useRef } from "react";

const AnimatedLogoLogo = () => {
    const ref = useRef(null);
    const { scrollY } = useScroll({ target: ref, offset: ["start start", "end start"] });

    // Scale from 1 to 0.5 as you scroll 0 to 200px
    const scale = useTransform(scrollY, [0, 600], [1, 0.13]);
    const y = useTransform(scrollY, [0, 600], [0, -380]);
    const x = useTransform(scrollY, [0, 600], ["-50%", "-50%"]);

    return (
        <motion.img
            src={`${import.meta.env.BASE_URL}Zeist-logo.svg`}
            alt="Company Logo"
            style={{
                position: "fixed",
                top: "18%",
                left: "50%",
                transform: "translate(-50%, 0)",
                width: 400,
                zIndex: 999,
                scale,
                y,
                x,
            }}
        />
    );
};

