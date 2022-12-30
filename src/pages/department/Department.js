import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './depatment.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import CustomModal from 'components/modal/Modal';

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
  const [page, setPage] = useState(1);

  const limit = 10;

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [departmentId, setDepartmentId] = useState('');
  console.log(departmentId, 'departmentId');

  const allCompanyList = useSelector(state => state.auth.allCompanyList);
  console.log(allCompanyList, 'allCompanyList');
  const [companyIds, setCompanyIds] = useState('');

  const totalDepartmentCount = useSelector(state => state.auth.getDeptList);
  const totalPages_pre = totalDepartmentCount?.totalCount / limit;
  const totalPages = totalDepartmentCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  useEffect(() => {
    setCompanyIds(allCompanyList && allCompanyList.length ? allCompanyList[0]._id : '');
  }, [allCompanyList]);

  const deleteItem = val => {
    setDepartmentId(val);
    setShow(true);
  };

  const getDeptList = useSelector(state => state.auth.getDeptList);
  console.log(getDeptList, 'getDeptList');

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

  useEffect(() => {
    if (companyIds) {
      dispatch(AuthActions.listDepartmentRequest({ skip: page, limit: limit, keyword: '', companyId: companyIds }));
    }
  }, [page]);

  useEffect(() => {
    if (companyIds) {
      dispatch(AuthActions.listDepartmentRequest({ skip: 1, limit: limit, keyword: '', companyId: companyIds }));
      setPage(1);
    }
  }, [companyIds]);

  const editDepartment = editData => {
    history.push({ pathname: ADD_DEPARTMENT, state: editData });
  };

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listDepartmentRequest({ skip: page, limit: limit, keyword: e.target.value, companyId: companyIds }));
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
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '48px', padding: '8px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={e => handleChange(e)}
        />
        <Grid item xs={4}>
          <S.title>
            <TranslationMessage id="drop_companyName" />
          </S.title>
          <select
            name="companyId"
            value={companyIds}
            style={{ borderRadius: '6px', padding: '8px', fontSize: '16px' }}
            onChange={e => {
              setCompanyIds(e.target.value);
            }}
          >
            {allCompanyList?.map(opt => (
              <option selected={opt?._id === companyIds} value={opt?._id}>
                {opt?.name}
              </option>
            ))}
          </select>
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
        {getDeptList?.data?.map(x => (
          <S.tr>
            <S.td>{x?.department}</S.td>

            <S.td>{x?.departmentCode}</S.td>
            <S.td>{moment(x?.createdAt).format('MM/DD/YYYY')}</S.td>
            <S.td>{moment(x?.updatedAt).format('MM/DD/YYYY')}</S.td>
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
              <S.actionDiv>
                <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editDepartment(x)} />
                <AiOutlineDelete
                  size={18}
                  color={'#ff1931'}
                  onClick={() => {
                    deleteItem(x?._id);
                  }}
                />
              </S.actionDiv>
            </S.td>
          </S.tr>
        ))}
        <tbody className="table-body"></tbody>
      </S.table>

      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 0} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Department;
