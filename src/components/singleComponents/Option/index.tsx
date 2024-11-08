// import "./styles.css";

// interface OptionProps {
//   backgroundUrl: string;
//   iconClass: string;
//   mainText: string;
//   subText: string;
//   active?: boolean;
// }

// const Option: React.FC<OptionProps> = ({
//   backgroundUrl,
//   iconClass,
//   mainText,
//   subText,
//   active = false
// }) => (
//   <div
//     className={`option ${active ? "active" : ""}`}
//     style={
//       { "--optionBackground": `url(${backgroundUrl})` } as React.CSSProperties
//     }
//   >
//     <div className="shadow"></div>
//     <div className="label">
//       <div className="icon">
//         <i className={iconClass}></i>
//       </div>
//       <div className="info">
//         <div className="main">{mainText}</div>
//         <div className="sub">{subText}</div>
//       </div>
//     </div>
//   </div>
// );

// export default Option;
