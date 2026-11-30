// Support common classic and React-rendered GitHub code containers.
export const CODE='[data-code-marker], .blob-code, .blob-code-inner, [data-testid="diff-line-content"], [data-testid="code-line"], [data-testid="code-cell"], .react-code-line, td[data-line-number], [data-line-number]';
export const FILE='[data-path], [data-file-path], .file, [data-testid="diff-file"]';
export function codeElement(node){const e=node?.nodeType===Node.TEXT_NODE?node.parentElement:node;return e instanceof Element?e.closest(CODE):null;}
