export default function Privacy() {
  return (
    <div className="container page">
      <h1>Privacy</h1>
      <p className="muted">
        (Mock) Chính sách bảo mật: dữ liệu thu thập, mục đích sử dụng, thời hạn lưu trữ, quyền của người dùng...
      </p>

      <div className="stack mt16">
        <div className="card">
          <div className="card__title">Data we collect</div>
          <p className="muted">Email, thông tin booking, và dữ liệu kỹ thuật phục vụ vận hành.</p>
        </div>
        <div className="card">
          <div className="card__title">Your rights</div>
          <p className="muted">Bạn có thể yêu cầu xem/xóa dữ liệu theo quy định.</p>
        </div>
      </div>
    </div>
  );
}
