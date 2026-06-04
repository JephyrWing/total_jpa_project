import "./App.css";
import Table from "react-bootstrap/Table";
import api from "./api";
import { useEffect, useState } from "react";
import Pagination from "react-bootstrap/Pagination";

function App() {
  // 데이터 가져와서 사용할 state 선언
  const [users, setUsers] = useState([]);

  // 현재 페이지 번호 스테이트
  const [page, setPage] = useState(0);

  // 전체 페이지 수를 저장하는 스테이트(페이징 번호)
  const [totalPages, setTotalPages] = useState(0);

  // 한 화면에 10개 페이지씩 보여주기 처리
  // (현재 페이지)/10 의 몫을 이용
  // 마지막 그룹 : 마지막 페이지와 전체 페이지 수 중 작은 값 선택
  const [pageGroup, setPageGroup] = useState(Math.floor(page / 10));
  let startPage = pageGroup*10;
  let endPage = Math.min(startPage + 10, totalPages)

  // 처음 페이지가 로딩되면 DB에서 api 요청하기
  // localhost:8080/api는 api가 갖고 있다
  useEffect(() => {
    // 나는 프로젝트 전체를 열어서 요청했을 때 정보가 문제 없이 들어온다.
    // 하지만 front 폴더로만 열어서 실행할 경우엔 정보를 읽어올 수 없다.(Cors 에러)
    api
      .get(`/get-page?page=${page}&size=10`)
      .then((res) => {
        console.log(res.data);
        setUsers(res.data.content);
        setPage(res.data.page);
        setTotalPages(res.data.totalPages);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [page, pageGroup]); // page 값이 바뀔 때마다 실행

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-primary">User 목록</h1>
        <p className="text-secondary">
          Spring Boot + React + JPA Sample Project
        </p>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>LikeColor</th>
            <th>생성일</th>
            <th>수정일</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.likeColor}</td>
                <td>{new Date(user.createdAt).toLocaleString("ko-KR")}</td>
                <td>{new Date(user.updatedAt).toLocaleString("ko-KR")}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      {/* Pagination 시작 */}
      <div className="d-flex justify-content-center mt-4">
        <Pagination>
          <Pagination.First
            disabled={page == 0}
            onClick={() => {
              setPage(0);
              setPageGroup(0);
            }}
          />
          <Pagination.Prev
            disabled={pageGroup == 0}
            onClick={() => {
              setPageGroup(pageGroup-1);
            }}
          />
          {[...Array(endPage - startPage)].map((_default, index) => {
            let pageNumber = startPage + index;
            return (
              <Pagination.Item
                key={index}
                active={page == pageNumber}
                onClick={() => {
                  setPage(pageNumber);
                }}
              >
                {pageNumber + 1}
              </Pagination.Item>
            );
          })}
          <Pagination.Next
            disabled={pageGroup == Math.floor((totalPages-1)/10)}
            onClick={() => {
              setPageGroup(pageGroup+1);
            }}
          />
          <Pagination.Last
            disabled={page == totalPages - 1}
            onClick={() => {
              setPage(totalPages - 1);
              setPageGroup(Math.floor((totalPages - 1) / 10));
            }}
          />
        </Pagination>
      </div>
      {/* Pagination 종료 */}
    </div>
  );
}

export default App;
