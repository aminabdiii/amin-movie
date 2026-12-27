import { Link } from 'react-router-dom';
import { CircleAlert, RotateCw } from 'lucide-react';

function Message({ title, children = null, icon: Icon = CircleAlert, retry = null }) {
  return (
    <div className="message">
      <Icon />
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {retry
        ? <button className="button primary" onClick={retry}><RotateCw />Try again</button>
        : <Link className="button primary" to="/Home">Discover titles</Link>}
    </div>
  );
}

export default Message;
