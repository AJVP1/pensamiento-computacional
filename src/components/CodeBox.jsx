const CodeBox = ({ title, children }) => {
  return (
    <div className="code-box">
      <div className="code-header">{title}</div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
};

export default CodeBox;
