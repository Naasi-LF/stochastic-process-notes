// 各章笔记共用的小组件
// 每节开头的一句话理解
export const Key = ({ children }) => <p className="key-idea"><b>核心理解</b>{children}</p>;
// 课件里写得含糊、容易误解或有错的地方
export const Note = ({ children }) => <p className="caution"><b>注意</b>{children}</p>;
