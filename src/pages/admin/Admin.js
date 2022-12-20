import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './admin.styles';
import { useHistory } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import CustomModal from 'components/modal/Modal';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

//ROUTES
import { ADD_ADMIN } from '../../routes/routes';

const Admin = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const [show, setShow] = useState(false);

  const getAdminList = useSelector(state => state.auth.getAdminList);
  console.log(getAdminList, 'getAdminList');

  const totalAdminCount = useSelector(state => state.auth.getAdminList);
  const totalPages_pre = totalAdminCount / limit;
  const totalPages = totalAdminCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const handleCancel = () => setShow(false);
  const [adminId, setAdminId] = useState('');
  console.log(adminId, 'adminId');

  const names = ['Frist Name', 'Last Name', 'Company', 'Email Address', 'Status', 'Active', 'Date', 'Actions'];

  const editAdmin = editData => {
    history.push({ pathname: ADD_ADMIN, state: editData });
  };

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listAdminRequest({ skip: page, limit: limit, keyword: e.target.value }));
  };

  const deleteItem = val => {
    setAdminId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listAdminRequest());
    };

    dispatch(
      AuthActions.deleteAdminRequest({
        data: {
          id: adminId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  useEffect(() => {
    dispatch(AuthActions.listAdminRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'admin' })}>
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
          placeholder="Search"
          style={{ marginTop: '14px', padding: '6px', borderRadius: '6px', border: '1px solid black', width: '20%' }}
          onChange={e => handleChange(e)}
        />
        <S.button onClick={() => history.push(ADD_ADMIN)}>Create Admin</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getAdminList?.map(x => (
            <S.tr>
              <S.td>{x?.firstName}</S.td>
              <S.td>{x?.lastName}</S.td>
              <S.td>{x?.company}</S.td>
              <S.td>{x?.email}</S.td>
              <S.td>
                {x?.status ? (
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
                {x?.isVerified ? (
                  <>
                    <MdVerified style={{ color: 'green' }} />
                  </>
                ) : (
                  <>
                    <MdCancel style={{ color: 'red' }} />
                  </>
                )}
              </S.td>
              <S.td>{x?.date}</S.td>
              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} color={'#2196f3'} size={18} onClick={() => editAdmin(x)} />
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(x._id);
                    }}
                  />
                </S.actionDiv>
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

export default Admin;
