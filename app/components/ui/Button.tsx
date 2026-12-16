import Link from "next/link";


interface ButtonProps {

    children: React.ReactNode;

    href?: string;

    variant?: "primary" | "secondary";

}


const Button = ({
    children,
    href = "#",
    variant = "primary",

}: ButtonProps) => {


    const styles = {

        primary:
        "bg-blue-600 text-white hover:bg-blue-700",

        secondary:
        "border border-blue-600 text-blue-600 hover:bg-blue-50"

    };


    return (

        <Link

            href={href}

            className={`
                inline-flex
                items-center
                justify-center
                px-6
                py-3
                rounded-full
                font-medium
                transition
                duration-300
                ${styles[variant]}
            `}

        >

            {children}

        </Link>

    );

};


export default Button;