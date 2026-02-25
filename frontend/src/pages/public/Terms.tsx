export default function Terms() {
  return (
    <div className="container page">
      <h1>Terms</h1>
      <p className="muted">
        (Mock) Điều khoản sử dụng: phạm vi dịch vụ, quyền & trách nhiệm, giới hạn trách nhiệm...
      </p>

      <div className="stack mt16">
        <div className="card">
          <div className="card__title">1) Usage</div>
          <p className="muted">Bạn đồng ý sử dụng dịch vụ đúng pháp luật và không lạm dụng hệ thống.</p>
        </div>
        <div className="card">
          <div className="card__title">2) Payments</div>
          <p className="muted">Giá hiển thị có thể thay đổi theo thời điểm/nhà cung cấp.</p>
        </div>
      </div>
    </div>
  );
}
