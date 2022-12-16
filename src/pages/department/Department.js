import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './depatment.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import CustomModal from 'components/modal/Modal';
import Multiselect from 'multiselect-react-dropdown';
import Pagination from '@material-ui/lab/Pagination';
import moment from 'moment';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import TranslationMessage from 'configs/translations/TranslationMessage';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

//ROUTES
import { ADD_DEPARTMENT } from '../../routes/routes';

const Department = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [departmentId, setDepartmentId] = useState('');
  console.log(departmentId, 'departmentId');

  const deleteItem = val => {
    setDepartmentId(val);
    setShow(true);
  };

  const getDeptList = useSelector(state => state.auth.getDeptList);
  console.log(getDeptList, 'getDeptList');
  const [page, setPage] = useState(1);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listDepartmentRequest());
    };

    dispatch(
      AuthActions.deleteDepartmentRequest({
        data: {
          id: departmentId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const dropdowns = ['HCL ', 'samsung'];

  useEffect(() => {
    dispatch(AuthActions.listDepartmentRequest());
  }, []);

  const editDepartment = editData => {
    history.push({ pathname: ADD_DEPARTMENT, state: editData });
  };

  const names = ['Department Name', 'Department Code', 'Created At', 'Updated At', 'Status', 'Actions'];

  return (
    <Layout heading={intl.formatMessage({ id: 'department' })}>
      <CustomModal
        confirmBtn
        show={show}
        handleOk={handleDelete}
        handleCancel={handleCancel}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      />
      <S.buttonContainer>
        <input
          type="text"
          value=""
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '48px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={() => {}}
        />
        <Grid item xs={4}>
          <S.Title>
            <TranslationMessage id="drop_companyName" />
          </S.Title>
          <Multiselect singleSelect isObject={false} options={dropdowns} />
        </Grid>
        <S.button onClick={() => history.push(ADD_DEPARTMENT)}>Add Department</S.button>
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>
        {getDeptList?.map(x => (
          <S.tr>
            <S.td>{x.name}</S.td>

            <S.td>{x.departmentCode}</S.td>
            <S.td>{moment(x.createdAt).format('MM/DD/YYYY')}</S.td>
            <S.td>{moment(x.updatedAt).format('MM/DD/YYYY')}</S.td>
            <S.td>
              {x.status ? (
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
                <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editDepartment(x)} />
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
        <tbody className="table-body"></tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={3} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Department;
