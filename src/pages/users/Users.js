import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './users.styles';
import Pagination from '@material-ui/lab/Pagination';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CustomModal from 'components/modal/Modal';
import { Grid } from '@material-ui/core';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import TranslationMessage from 'configs/translations/TranslationMessage';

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

  const [departmentIds, setDepartmentIds] = useState('');

  const DeptUsersList = useSelector(state => state.auth.DeptUsersList);
  console.log(DeptUsersList, 'DeptUsersList');

  useEffect(() => {
    dispatch(AuthActions.ListAllDeptUsersRequest());
  }, []);

  const getUserList = useSelector(state => state.auth.getUserList);

  const totalUserCount = useSelector(state => state.auth.getUserList);
  const totalPages_pre = totalUserCount?.totalCount / limit;
  const totalPages = totalUserCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [userId, setUserId] = useState('');
  const [excelFile, setExcelFile] = useState();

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

  useEffect(() => {
    dispatch(AuthActions.listUserRequest({ skip: page, limit: limit, departmentId: departmentIds }));
  }, [page]);

  useEffect(() => {
    dispatch(AuthActions.listUserRequest({ skip: 1, limit: limit, departmentId: departmentIds }));
    setPage(1);
  }, [departmentIds]);

  const handleFile = e => {
    console.log(e.target.files[0], 'fileeee');
    let files = e.target.files;
    const formData = new FormData();
    setExcelFile(files[0]);
    formData.append('files', excelFile);

    dispatch(AuthActions.importCodesRequest(formData));
  };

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
        <Grid item xs={4}>
          <S.Title>
            <TranslationMessage id="drop_deptId" />
          </S.Title>
          <select
            name="departmentId"
            onChange={e => {
              setDepartmentIds(e.target.value);
            }}
            style={{ padding: '8px', borderRadius: '6px', width: '50%', fontSize: '16px' }}
          >
            <option value="">Select Department:</option>
            {DeptUsersList?.map(opt => (
              <option selected={opt?.name === departmentIds || opt?._id === departmentIds} value={opt?._id}>
                {opt?.name}
              </option>
            ))}
          </select>
        </Grid>

        <S.ImportDiv>
          <S.Title>
            <TranslationMessage id="import_users" />
          </S.Title>

          <input type="file" id="myFile" style={{ width: '50%' }} onChange={handleFile} name="filename"></input>
        </S.ImportDiv>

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
          {getUserList?.data?.map(user => (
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
        <Pagination count={totalPages ? totalPages : 0} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Users;
