import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './users.styles';
import Pagination from '@material-ui/lab/Pagination';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CustomModal from 'components/modal/Modal';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

//ROUTES
import { ADD_USER } from '../../routes/routes';

import { AiOutlineEdit, AiOutlineDelete, AiOutlineLogout } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

const Users = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();

  const names = ['First Name', 'Last Name', 'Department', 'AccessCode', 'Email', 'Active', 'IsLogin ', 'Actions', 'logout'];
  const [page, setPage] = useState(1);
  const limit = 10;

  const getUserList = useSelector(state => state.auth.getUserList);

  const totalUserCount = useSelector(state => state.auth.getUserList);
  const totalPages_pre = totalUserCount / limit;
  const totalPages = totalUserCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [userId, setUserId] = useState('');

  const deleteItem = val => {
    setUserId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listUserRequest());
    };
    dispatch(
      AuthActions.deleteUserRequest({
        data: {
          id: userId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const editUser = editData => {
    history.push({ pathname: ADD_USER, state: editData });
  };

  const logoutUser = id => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listUserRequest());
    };
    dispatch(
      AuthActions.logoutUserRequest({
        data: {
          id: id,
        },
        functionStateUpdate,
      })
    );
  };

  const changePage = (_selected, value) => {
    setPage(Number(value));
  };

  // function doupload() {
  //   let data = document.getElementById('file').files[0];
  //   let entry = document.getElementById('file').files[0];
  //   console.log('doupload', entry, data);

  //   location.reload();
  // }
  useEffect(() => {
    dispatch(AuthActions.listUserRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'users' })}>
      <CustomModal
        confirmBtn
        show={show}
        handleCancel={handleCancel}
        handleOk={handleDelete}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      />

      <S.buttonContainer>
        <input
          type="text"
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '48px', border: '1px solid black', padding: '6px', borderRadius: '6px', width: '20%' }}
          onChange={() => {}}
        />
        <input type="file" id="myFile" style={{ marginTop: '48px', padding: '8px', width: '20%' }} name="filename"></input>

        {/* <S.button type="submit" onClick={doupload()}>
          Import
        </S.button> */}
        <S.button onClick={() => history.push(ADD_USER)}>Add User</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(user => (
              <S.th>{user}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getUserList.map(user => (
            <S.tr>
              <S.td>{user.firstName}</S.td>

              <S.td>{user.lastName}</S.td>

              <S.td>{user.department}</S.td>
              <S.td>{user.accessCode}</S.td>
              <S.td>{user.email}</S.td>

              <S.td>
                {user.active ? (
                  <>
                    <MdVerified style={{ color: 'green' }} />
                  </>
                ) : (
                  <>
                    <MdCancel style={{ color: 'red' }} />
                  </>
                )}
              </S.td>
              <S.td>
                {user.isLogin ? (
                  <>
                    <MdVerified style={{ color: 'green' }} />
                  </>
                ) : (
                  <>
                    <MdCancel style={{ color: 'red' }} />
                  </>
                )}
              </S.td>
              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editUser(user)} />
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(user._id);
                    }}
                  />
                </S.actionDiv>
              </S.td>
              <S.td>
                <AiOutlineLogout onClick={() => logoutUser(user._id)} />
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 10} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Users;
