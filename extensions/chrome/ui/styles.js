// Shadow DOM isolates the popup from GitHub's page styles.
export const styles=`
:host{all:initial;position:fixed;z-index:2147483647;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#24292f}
*{box-sizing:border-box}
.panel{width:min(350px,calc(100vw - 24px));max-height:min(470px,calc(100vh - 24px));overflow:auto;background:#fff;color:#24292f;border:1px solid #d0d7de;border-radius:9px;padding:13px;box-shadow:0 8px 24px #0003}
header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-weight:650}
p{margin:3px 0 10px;overflow-wrap:anywhere}ul{margin:3px 0 10px;padding-left:18px}li{margin:2px 0;overflow-wrap:anywhere}
strong{font-weight:650}button{font:inherit;cursor:pointer;border:1px solid #d0d7de;background:#f6f8fa;color:inherit;border-radius:6px;padding:5px 9px}button:hover{filter:brightness(.94)}button:focus-visible{outline:2px solid #0969da;outline-offset:2px}
.trigger{box-shadow:0 3px 12px #0003;font-weight:600}.close{padding:1px 7px}.answer{padding:8px;border-radius:6px;background:#f6f8fa;margin:7px 0 0}.muted{color:#57606a}
@media(prefers-color-scheme:dark){:host{color:#e6edf3}.panel{background:#161b22;color:#e6edf3;border-color:#30363d}button,.answer{background:#21262d;border-color:#30363d;color:#e6edf3}.muted{color:#8b949e}}
`;
