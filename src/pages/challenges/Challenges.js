import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './challenges.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

import { getImageUrl } from '../../configs/utils';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

//ROUTES
import { ADD_CHALLENGES } from '../../routes/routes';

const Challenges = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const totalCompanyCount = useSelector(state => state.auth.getCompanyList);
  const totalPages_pre = totalCompanyCount / limit;
  const totalPages = totalCompanyCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const getCompanyList = useSelector(state => state.auth.getCompanyList);
  console.log('getCompanyList', getCompanyList);
  const names = ['Company Name', 'Company Logo', 'Company Code', 'Color Code', 'Status', 'Actions'];

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit, keyword: e.target.value }));
  };

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [companyId, setCompanyId] = useState('');

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  const deleteItem = val => {
    setCompanyId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listCompanyRequest());
    };

    dispatch(
      AuthActions.deleteCompanyRequest({
        data: {
          id: companyId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const editCompany = editData => {
    history.push({ pathname: ADD_COMPANY, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'company' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_CHALLENGES)}>Add Challenges</S.button>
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
          {getCompanyList?.map(x => (
            <S.tr>
              <S.td>{x.name}</S.td>
              <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(x?.logo)} alt="companylogo-img" />
              {console.log('data', x)}
              <S.td>{x.companyCode}</S.td>
              <S.td>{x.colorCode}</S.td>
              <S.td>
                {x.status ? (
                  <>
                    <MdVerified />
                  </>
                ) : (
                  <>
                    <MdCancel />
                  </>
                )}
              </S.td>
              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editCompany(x)} />
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(x._id);
                    }}
                  />
                </S.ActionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      {/* <S.Pagination>
        <Pagination count={totalPages ? totalPages : 10} page={page} onChange={changePage} variant="outlined" shape="rounded" />
      </S.Pagination> */}
    </Layout>
  );
};

export default Challenges;
