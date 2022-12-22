import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './accessCodes.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import Pagination from '@material-ui/lab/Pagination';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit } from 'react-icons/ai';
import { FiDownload } from 'react-icons/fi';
// import TranslationMessage from 'configs/translations/TranslationMessage';

//ROUTES
import { ADD_ACCESS_CODE } from '../../routes/routes';

const AccessCodes = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  // const allCompanyList = useSelector(state => state.auth.allCompanyList);
  // console.log(allCompanyList, 'allCompanyList');
  // const [companyIds, setCompanyIds] = useState('');

  // useEffect(() => {
  //   dispatch(AuthActions.listAllCompanyRequest());
  // }, []);

  const totalAccessCount = useSelector(state => state.auth.listAccess);
  const totalPages_pre = totalAccessCount?.totalCount / limit;
  const totalPages = totalAccessCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const listAccess = useSelector(state => state.auth.listAccess);
  console.log('listAccess', listAccess);
  const names = ['Company Name', 'Department Name', 'Access Codes First', 'Access Codes Last', 'Access Code Count', 'Actions', 'Download Codes'];

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listAccessRequest({ skip: page, limit: limit, keyword: e.target.value }));
  };

  const editAccess = editData => {
    history.push({ pathname: ADD_ACCESS_CODE, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listAccessRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  const exportCodes = id => {
    dispatch(
      AuthActions.exportCodesRequest({
        data: {
          id: id,
        },
      })
    );
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'accesscodes' })}>
      <S.buttonContainer>
        {/* <Grid item xs={4}>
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
        </Grid> */}
        <input
          type="text"
          placeholder="Search"
          style={{ marginTop: '35px', padding: '6px', borderRadius: '6px', border: '1px solid black', width: '25%' }}
          onChange={e => handleChange(e)}
        />
        <S.button onClick={() => history.push(ADD_ACCESS_CODE)}>Add Access Code</S.button>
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
          {listAccess?.data?.map(access => (
            <S.tr>
              <S.td>{access.companyName}</S.td>
              <S.td>{access.departmentName}</S.td>
              <S.td>{access.accessCodesfirst}</S.td>
              <S.td>{access.accessCodeslast}</S.td>
              <S.td>{access.accessCodeCount}</S.td>

              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editAccess(access)} />
                </S.ActionDiv>
              </S.td>
              <S.td>
                <FiDownload onClick={() => exportCodes(access._id)} />
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 3} page={page} onChange={changePage} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default AccessCodes;
