"use client";

import { motion } from "framer-motion";
import { Box, BoxProps } from "@mui/material";

interface MotionBoxProps extends BoxProps {
    animate?: any;
    initial?: any;
}

const MotionBox = ({children, animate, initial, ...props }: MotionBoxProps) => {
    return (
        <Box
        component={motion.div}
        initial={initial}
        animate={animate}
        {...props}
        >
        {children}
        </Box>
    );
};

export default MotionBox;