export default function PageShell({ title, breadcrumb, children }) {
  return (
    <>
      <div className="row wrapper border-bottom white-bg page-heading">
        <div className="col-lg-10">
          <h2>{title}</h2>
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/summarket/dashboard">{breadcrumb}</a>
            </li>
            <li className="breadcrumb-item active">
              <strong>{title}</strong>
            </li>
          </ol>
        </div>
      </div>
      <div className="wrapper wrapper-content animated fadeInRight">{children}</div>
    </>
  );
}
