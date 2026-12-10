import styles from "./Logo.module.css";

export const Logo = () => {
  return (
    <div className={styles.logo}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36.85 9.15">
        <text y="4.29" strokeWidth=".32" fontSize="7.69" fontWeight="600">
          {" "}
          <tspan
            x="0"
            y="4.29"
            fontFamily="Blatant"
            fontWeight="400"
            style={{ textAlign: "start" }}
          >
            Lenguaraz
          </tspan>
        </text>
        <text
          x="16.51"
          y="9.1"
          fill="#cb4953"
          strokeWidth=".22"
          fontFamily="Blatant"
          fontSize="5.18"
          fontWeight="400"
        >
          {" "}
          <tspan x="16.51" y="9.1" style={{ textAlign: "start" }}>
            fest.com
          </tspan>
        </text>
      </svg>
      <span> Festival Lenguaraz, Murcia del 5 al 9 de Noviembre</span>
    </div>
  );
};
